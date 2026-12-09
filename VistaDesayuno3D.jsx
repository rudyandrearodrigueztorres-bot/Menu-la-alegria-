import React, { useState, useEffect, useRef } from 'react';

// Referencias de las imágenes para las 4 vistas del desayuno
const VISTAS_DESAYUNO = [
  {
    id: 'frontal',
    label_es: 'Vista Frontal',
    label_en: 'Front View',
    src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    desc_es: 'Ángulo principal: Tostada con tomate y café con leche con latte art',
    desc_en: 'Main angle: Toast with crushed tomato and latte art coffee',
  },
  {
    id: 'lateral',
    label_es: 'Vista Lateral',
    label_en: 'Side View',
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    desc_es: 'Grosor de la rebanada artesanal de pan y taza en perfil',
    desc_en: 'Artisanal bread slice thickness and cup in profile',
  },
  {
    id: 'trasera',
    label_es: 'Vista Trasera',
    label_en: 'Rear View',
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    desc_es: 'Perspectiva posterior del conjunto sobre plato de cerámica',
    desc_en: 'Rear perspective of the set on ceramic plate',
  },
  {
    id: 'superior',
    label_es: 'Vista Superior',
    label_en: 'Top View',
    src: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    desc_es: 'Plano cenital: detalle del tomate, aceite de oliva y dibujo del café',
    desc_en: 'Zenithal top-down view: tomato detail, olive oil, and latte art',
  },
];

export default function VistaDesayuno3D({ onClose }) {
  const [idioma, setIdioma] = useState('ES');
  const [vistaActiva, setVistaActiva] = useState(0);
  const [errorCamara, setErrorCamara] = useState(false);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopTracks = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const handleClose = () => {
    stopTracks();
    if (typeof onClose === 'function') onClose();
  };

  // Activar cámara trasera
  useEffect(() => {
    let active = true;

    async function activarCamara() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (active) setErrorCamara(true);
        return;
      }
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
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
        console.error('Error de cámara:', err);
        if (active) setErrorCamara(true);
      }
    }

    activarCamara();
    return () => {
      active = false;
      stopTracks();
    };
  }, []);

  return (
    <div style={styles.container}>
      {/* 1. Fondo de la cámara real */}
      <video ref={videoRef} autoPlay playsInline muted style={styles.video} />
      <div style={styles.overlay} />

      {/* 2. Cabecera */}
      <div style={styles.header}>
        <div style={styles.langSelector}>
          <button
            type="button"
            onClick={() => setIdioma('ES')}
            style={{
              ...styles.langBtn,
              fontWeight: idioma === 'ES' ? 'bold' : 'normal',
              opacity: idioma === 'ES' ? 1 : 0.6,
            }}
          >
            ES
          </button>
          <button
            type="button"
            onClick={() => setIdioma('EN')}
            style={{
              ...styles.langBtn,
              fontWeight: idioma === 'EN' ? 'bold' : 'normal',
              opacity: idioma === 'EN' ? 1 : 0.6,
            }}
          >
            EN
          </button>
        </div>
        <button type="button" onClick={handleClose} style={styles.closeBtn}>
          ✕
        </button>
      </div>

      {/* 3. Visor de imagen 3D rotativo interactivo */}
      <div style={styles.viewer3D}>
        <img
          src={VISTAS_DESAYUNO[vistaActiva].src}
          alt={
            idioma === 'ES'
              ? VISTAS_DESAYUNO[vistaActiva].label_es
              : VISTAS_DESAYUNO[vistaActiva].label_en
          }
          style={styles.foodImage}
        />
        <div style={styles.hintBadge}>
          {idioma === 'ES'
            ? 'Vista 360° • Toca las caras abajo'
            : '360° View • Tap views below'}
        </div>
        {errorCamara && (
          <div style={styles.cameraWarning}>
            {idioma === 'ES'
              ? 'Cámara no disponible. Mostrando previsualización.'
              : 'Camera not available. Showing preview.'}
          </div>
        )}
      </div>

      {/* 4. Selector de las 4 caras */}
      <div style={styles.carouselContainer}>
        <div style={styles.carousel}>
          {VISTAS_DESAYUNO.map((vista, idx) => (
            <button
              key={vista.id}
              type="button"
              onClick={() => setVistaActiva(idx)}
              style={{
                ...styles.card,
                border:
                  vistaActiva === idx
                    ? '2px solid #D97706'
                    : '1px solid rgba(255,255,255,0.2)',
                backgroundColor:
                  vistaActiva === idx
                    ? 'rgba(217, 119, 6, 0.2)'
                    : 'rgba(0,0,0,0.6)',
              }}
            >
              <img src={vista.src} alt={vista.id} style={styles.thumb} />
              <span style={styles.cardLabel}>
                {idioma === 'ES' ? vista.label_es : vista.label_en}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 5. Ficha del plato */}
      <div style={styles.bottomCard}>
        <div style={styles.titleRow}>
          <h2 style={styles.title}>
            {idioma === 'ES' ? 'Desayuno Sin Zumo' : 'Breakfast Without Juice'}
          </h2>
          <span style={styles.price}>3,40 €</span>
        </div>
        <p style={styles.description}>
          {idioma === 'ES'
            ? 'Tostada de pan rústico con tomate triturado, aceite de oliva virgen extra y café con leche.'
            : 'Rustic toasted bread with crushed tomato, extra virgin olive oil, and coffee with milk.'}
        </p>
        <div style={styles.allergenRow}>
          <span style={styles.badge}>⚠️ Gluten</span>
          <span style={styles.badge}>
            ⚠️ {idioma === 'ES' ? 'Lácteos' : 'Dairy'}
          </span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    position: 'fixed',
    inset: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#111',
    overflow: 'hidden',
    fontFamily: 'sans-serif',
    zIndex: 9999,
  },
  video: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    zIndex: 1,
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background:
      'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.6) 100%)',
    zIndex: 2,
    pointerEvents: 'none',
  },
  header: {
    position: 'absolute',
    top: '16px',
    left: '16px',
    right: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  langSelector: {
    display: 'flex',
    gap: '6px',
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: '4px',
    borderRadius: '16px',
  },
  langBtn: {
    border: 'none',
    background: 'none',
    color: '#fff',
    padding: '4px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    cursor: 'pointer',
  },
  closeBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: 'rgba(0,0,0,0.6)',
    border: 'none',
    color: '#fff',
    fontSize: '16px',
    cursor: 'pointer',
  },
  viewer3D: {
    position: 'absolute',
    top: '15%',
    bottom: '260px',
    left: '20px',
    right: '20px',
    zIndex: 5,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  foodImage: {
    maxWidth: '100%',
    maxHeight: '85%',
    borderRadius: '16px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    objectFit: 'contain',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  hintBadge: {
    marginTop: '10px',
    backgroundColor: 'rgba(0,0,0,0.7)',
    color: '#D97706',
    padding: '6px 12px',
    borderRadius: '12px',
    fontSize: '11px',
    fontWeight: 'bold',
  },
  cameraWarning: {
    marginTop: '6px',
    backgroundColor: 'rgba(0,0,0,0.75)',
    color: '#FCA5A5',
    padding: '4px 10px',
    borderRadius: '10px',
    fontSize: '11px',
  },
  carouselContainer: {
    position: 'absolute',
    bottom: '150px',
    left: '16px',
    right: '16px',
    zIndex: 10,
    overflowX: 'auto',
  },
  carousel: {
    display: 'flex',
    gap: '8px',
    paddingBottom: '4px',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '6px',
    borderRadius: '12px',
    minWidth: '75px',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  thumb: {
    width: '56px',
    height: '42px',
    borderRadius: '6px',
    objectFit: 'cover',
    marginBottom: '4px',
  },
  cardLabel: {
    fontSize: '10px',
    color: '#fff',
    whiteSpace: 'nowrap',
  },
  bottomCard: {
    position: 'absolute',
    bottom: '16px',
    left: '16px',
    right: '16px',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: '16px',
    padding: '16px',
    zIndex: 10,
    boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
  },
  titleRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: '4px',
  },
  title: {
    margin: 0,
    fontSize: '17px',
    fontWeight: 'bold',
    color: '#231F1E',
  },
  price: {
    fontSize: '17px',
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  description: {
    margin: '0 0 10px 0',
    fontSize: '12px',
    color: '#555',
    lineHeight: '1.4',
  },
  allergenRow: {
    display: 'flex',
    gap: '6px',
  },
  badge: {
    backgroundColor: '#FEF3C7',
    color: '#92400E',
    padding: '3px 8px',
    borderRadius: '6px',
    fontSize: '10px',
    fontWeight: '600',
  },
};
