import React, { useEffect, useRef, useState } from 'react';

// Datos de los platos de Cafetería La Alegría
const PLATOS_MENU = {
  'desayuno-sin-zumo': {
    id: 'desayuno-sin-zumo',
    nombre_es: 'Desayuno sin Zumo',
    nombre_en: 'Breakfast without Juice',
    descripcion_es:
      'Café caliente y tostada de pan con tomate triturado y aceite (sin zumo).',
    descripcion_en:
      'Hot coffee and toasted bread with crushed tomato and olive oil (no juice).',
    precio: '3,40 €',
    alergenos: ['Gluten', 'Lácteos'],
    alergenos_en: ['Gluten', 'Dairy'],
    glbUrl: '/models/desayuno-sin-zumo.glb',
  },
  bocadillos: {
    id: 'bocadillos',
    nombre_es: 'Tabla de Bocadillos Ibéricos',
    nombre_en: 'Spanish Ibérico Sandwiches Board',
    descripcion_es:
      'Dos bocadillos artesanales en pan rústico: uno de jamón serrano con queso y rúcula, y otro de salchichón ibérico, acompañados de aceitunas.',
    descripcion_en:
      'Two artisanal sandwiches on rustic bread: one with cured serrano ham, cheese, and arugula, and one with Iberian salchichón, served with olives.',
    precio: '6,50 €',
    alergenos: ['Gluten', 'Lácteos'],
    alergenos_en: ['Gluten', 'Dairy'],
    glbUrl: '/models/bocadillos.glb',
  },
};

export default function VistaMenuAR({ initialPlatoId = 'desayuno-sin-zumo', onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const modelRef = useRef(null);

  const [platoId, setPlatoId] = useState(
    PLATOS_MENU[initialPlatoId] ? initialPlatoId : 'desayuno-sin-zumo'
  );
  const [idioma, setIdioma] = useState('ES'); // 'ES' o 'EN'
  const [camaraError, setCamaraError] = useState(false);
  const [cargando3D, setCargando3D] = useState(true);
  const [error3D, setError3D] = useState(false);

  const plato = PLATOS_MENU[platoId];

  const stopCameraTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const handleClose = () => {
    stopCameraTracks();
    if (typeof onClose === 'function') onClose();
  };

  const handleSelectPlato = (id) => {
    if (id === platoId) return;
    setCargando3D(true);
    setError3D(false);
    setPlatoId(id);
  };

  // Iniciar la cámara trasera (environment) y limpiar al desmontar
  useEffect(() => {
    let active = true;

    async function iniciarCamara() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (active) setCamaraError(true);
        return;
      }
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        if (!active) {
          mediaStream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = mediaStream;
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error('Error al acceder a la cámara trasera:', err);
        if (active) setCamaraError(true);
      }
    }

    iniciarCamara();

    return () => {
      active = false;
      stopCameraTracks();
    };
  }, []);

  // Escuchar eventos load / error de <model-viewer>
  useEffect(() => {
    const el = modelRef.current;
    if (!el) return;
    const onLoad = () => {
      setCargando3D(false);
      setError3D(false);
    };
    const onError = () => {
      setCargando3D(false);
      setError3D(true);
    };
    el.addEventListener('load', onLoad);
    el.addEventListener('error', onError);
    return () => {
      el.removeEventListener('load', onLoad);
      el.removeEventListener('error', onError);
    };
  }, [platoId]);

  return (
    <div style={styles.contenedor}>
      {/* 1. Fondo de video de la cámara */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={styles.videoCamara}
      />

      {/* Oscurecedor sutil */}
      <div style={styles.overlaySutil} />

      {/* 2. Barra Superior (Selector ES | EN y Cerrar) */}
      <div style={styles.barraSuperior}>
        <div style={styles.selectorIdioma}>
          <button
            type="button"
            onClick={() => setIdioma('ES')}
            style={{
              ...styles.btnIdioma,
              backgroundColor: idioma === 'ES' ? '#6F4E37' : 'transparent',
              color: '#FFF',
            }}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => setIdioma('EN')}
            style={{
              ...styles.btnIdioma,
              backgroundColor: idioma === 'EN' ? '#6F4E37' : 'transparent',
              color: '#FFF',
            }}
          >
            EN
          </button>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label={idioma === 'ES' ? 'Cerrar vista AR' : 'Close AR view'}
          style={styles.btnCerrar}
        >
          ✕
        </button>
      </div>

      {/* Indicador de ayuda superior */}
      <div style={styles.guiaInstruccion}>
        <span>
          {idioma === 'ES'
            ? '📍 Apunta a tu mesa y mueve el objeto con un dedo'
            : '📍 Point at your table and drag to move the item'}
        </span>
      </div>

      {/* 3. Visor 3D Real (<model-viewer>) */}
      <div style={styles.contenedor3D}>
        {cargando3D && (
          <div style={styles.loader}>
            <div style={styles.spinner} />
            <span style={styles.textoLoader}>
              {idioma === 'ES' ? 'Cargando plato 3D...' : 'Loading 3D dish...'}
            </span>
          </div>
        )}

        {error3D && (
          <div style={styles.aviso3DError}>
            {idioma === 'ES'
              ? `No se pudo cargar el modelo 3D (${plato.glbUrl}). Verifica que el archivo exista en public/models/.`
              : `Could not load 3D model (${plato.glbUrl}). Check that the file exists in public/models/.`}
          </div>
        )}

        <model-viewer
          ref={modelRef}
          src={plato.glbUrl}
          alt={idioma === 'ES' ? plato.nombre_es : plato.nombre_en}
          ar
          ar-modes="webxr scene-viewer quick-look"
          camera-controls
          auto-rotate
          rotation-per-second="15deg"
          shadow-intensity="1.5"
          shadow-softness="0.7"
          exposure="1.2"
          camera-orbit="0deg 70deg 1.2m"
          min-camera-orbit="auto auto 0.6m"
          max-camera-orbit="auto auto 2m"
          style={styles.modelViewer}
        >
          <button slot="ar-button" style={styles.btnAR}>
            📷 {idioma === 'ES' ? 'Ver en mi mesa (AR)' : 'See on my table (AR)'}
          </button>
        </model-viewer>
      </div>

      {/* 4. Barra Inferior de Información del Plato + Selector rápido */}
      <div style={styles.tarjetaInfo}>
        <div style={styles.selectorPlatos}>
          {Object.values(PLATOS_MENU).map((item) => {
            const activo = item.id === platoId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPlato(item.id)}
                style={{
                  ...styles.btnPlatoChip,
                  backgroundColor: activo ? '#6F4E37' : '#F4F0EA',
                  color: activo ? '#FFF' : '#231F1E',
                }}
              >
                {idioma === 'ES' ? item.nombre_es : item.nombre_en}
              </button>
            );
          })}
        </div>

        <div style={styles.filaTitulo}>
          <h2 style={styles.nombrePlato}>
            {idioma === 'ES' ? plato.nombre_es : plato.nombre_en}
          </h2>
          <span style={styles.precioPlato}>{plato.precio}</span>
        </div>

        <p style={styles.descripcion}>
          {idioma === 'ES' ? plato.descripcion_es : plato.descripcion_en}
        </p>

        <div style={styles.filaAlergenos}>
          {(idioma === 'ES' ? plato.alergenos : plato.alergenos_en).map(
            (alergeno, idx) => (
              <span key={idx} style={styles.badgeAlergeno}>
                ⚠️ {alergeno}
              </span>
            )
          )}
        </div>

        {camaraError && (
          <div style={styles.alertaError}>
            {idioma === 'ES'
              ? 'No se pudo acceder a la cámara trasera. Revisa los permisos del navegador.'
              : 'Could not access rear camera. Please check browser permissions.'}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  contenedor: {
    position: 'fixed',
    inset: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#000',
    overflow: 'hidden',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    zIndex: 9999,
  },
  videoCamara: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 1,
  },
  overlaySutil: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 70%, rgba(0,0,0,0.5) 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  barraSuperior: {
    position: 'absolute',
    top: '16px',
    left: '16px',
    right: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  selectorIdioma: {
    display: 'flex',
    gap: '4px',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: '4px',
    borderRadius: '20px',
    backdropFilter: 'blur(8px)',
  },
  btnIdioma: {
    border: 'none',
    padding: '6px 12px',
    borderRadius: '16px',
    fontWeight: 'bold',
    fontSize: '13px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  btnCerrar: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    border: 'none',
    color: '#FFF',
    fontSize: '18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    backdropFilter: 'blur(8px)',
  },
  guiaInstruccion: {
    position: 'absolute',
    top: '72px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
    color: '#FFF',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500',
    zIndex: 10,
    whiteSpace: 'nowrap',
    backdropFilter: 'blur(4px)',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  contenedor3D: {
    position: 'absolute',
    top: '12%',
    bottom: '240px',
    left: 0,
    right: 0,
    zIndex: 5,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modelViewer: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
    outline: 'none',
  },
  btnAR: {
    position: 'absolute',
    bottom: '16px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#D97706',
    color: '#FFF',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '24px',
    fontSize: '14px',
    fontWeight: 'bold',
    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    zIndex: 15,
  },
  loader: {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    zIndex: 6,
    pointerEvents: 'none',
  },
  spinner: {
    width: '32px',
    height: '32px',
    border: '3px solid rgba(255,255,255,0.3)',
    borderTop: '3px solid #D97706',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  textoLoader: {
    color: '#FFF',
    fontSize: '14px',
    textShadow: '0 2px 4px rgba(0,0,0,0.5)',
  },
  aviso3DError: {
    position: 'absolute',
    maxWidth: '300px',
    backgroundColor: 'rgba(185, 28, 28, 0.9)',
    color: '#FFF',
    padding: '10px 14px',
    borderRadius: '12px',
    fontSize: '12px',
    textAlign: 'center',
    zIndex: 7,
  },
  tarjetaInfo: {
    position: 'absolute',
    bottom: '16px',
    left: '16px',
    right: '16px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '14px 18px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
    zIndex: 10,
    backdropFilter: 'blur(10px)',
  },
  selectorPlatos: {
    display: 'flex',
    gap: '6px',
    overflowX: 'auto',
    marginBottom: '10px',
    paddingBottom: '2px',
  },
  btnPlatoChip: {
    border: 'none',
    padding: '6px 12px',
    borderRadius: '9999px',
    fontSize: '11px',
    fontWeight: '600',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  },
  filaTitulo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '4px',
  },
  nombrePlato: {
    margin: 0,
    fontSize: '17px',
    fontWeight: '700',
    color: '#231F1E',
  },
  precioPlato: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#6F4E37',
  },
  descripcion: {
    margin: '0 0 10px 0',
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.35',
  },
  filaAlergenos: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  badgeAlergeno: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: '600',
  },
  alertaError: {
    marginTop: '10px',
    color: '#DC2626',
    fontSize: '12px',
    textAlign: 'center',
  },
};
