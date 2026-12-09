# Cafetería La Alegría — Estructura y Criterio UX/UI

## 1. Contexto de uso: Experiencia NFC en mesa
Al acercar el teléfono al chip NFC de la mesa, el comensal abre la carta directamente en el navegador móvil sin descargas ni registros. Todo el diseño responde a un uso **con una sola mano** (zona del pulgar en la mitad inferior para acciones principales y navegación rápida en la parte superior fija).

- **Carga percibida instantánea**: Tipografía legible desde el primer milisegundo, precios alineados a la derecha con cifras tabulares (`tabular-nums`) y jerarquía clara entre nombre, descripción y precio.
- **Bilingüe nativo (ES | EN)**: El selector de idioma en la cabecera cambia al instante tanto la interfaz como los nombres y descripciones de cada plato.
- **Seguridad alimentaria sin fricción**: El botón discreto de alérgenos abre un panel táctil claro con los 6 filtros clave (Sin Gluten, Sin Lactosa, Sin Frutos Secos, Sin Huevo, Sin Soja, Opciones Veganas) y muestra el recuento de platos compatibles en tiempo real.

---

## 2. Arquitectura de la información

### Cabecera fija (`sticky top-0`)
1. **Identidad**: Logotipo compacto + nombre *Cafetería La Alegría*.
2. **Selector de idioma `[ES | EN]`**: Pill segmentada de dos estados con alto contraste.
3. **Filtro de alérgenos**: Botón discreto con icono y badge numérico cuando hay filtros activos.

### Navegación por categorías (`sticky` bajo la cabecera)
Barra horizontal deslizable con 7 pestañas táctiles amplias (`min-height: 44px`) para saltar sin scroll eterno:
1. **Desayunos**
2. **Bebidas Calientes**
3. **Salados**
4. **Platos Caseros**
5. **Bocadillos**
6. **Brunch**
7. **Batidos**

### Tarjeta de plato
Cada plato se presenta en una tarjeta limpia sobre blanco puro (`#FFFFFF`) encima del fondo marfil cálido (`#FAF6F0`):
- **Nombre del plato** + **Precio visible** en la misma línea de lectura rápida.
- **Breve descripción** (máximo 2 líneas).
- **Insignias interactivas** en platos destacados (*Desayuno con Zumo, Tostada de Jamón Serrano, Tostada de Atún y Aguacate, Empanadas Colombianas, Tamal Latino, Brunch, Cappuccino*):
  - **Ver en 3D** (abre el visor 360° / AR).
  - **Personalizar** (para variantes de café, tostadas o complementos).

### Modal / Vista 3D Interactiva
- **Visor 3D central**: Área táctil de rotación 360°, controles de zoom (`+` / `-` / restablecer) y botón destacado **"Ver en tu mesa (AR)"**.
- **Ficha traducible (ES/EN)**: Nombre, descripción y badges de alérgenos presentes o libres.
- **Lista de pedido de mesa**: Botón principal **"Añadir a mi lista de pedido"** para que el cliente prepare su selección y la muestre o pida en barra.

### Pie de página NFC
Recordatorio sutil al final del recorrido:
> *"Carta accesible vía NFC en tu mesa · Toca el icono 3D para explorar los platos en detalle"*

---

## 3. Pantallas entregadas
1. **Menú Principal (`MenuPrincipal.html`)**: Carta completa navegable por categorías con cabecera fija, tarjetas destacadas con acceso 3D/Personalizar y barra inferior de resumen de pedido.
2. **Filtros de Alérgenos e Idioma (`FiltrosAlergenos.html`)**: Panel modal/hoja inferior con selección múltiple de alérgenos, cambio rápido ES/EN y vista previa de platos compatibles.
3. **Vista 3D del Plato (`Vista3DPlato.html`)**: Modal interactivo de plato destacado (*Brunch* / *Tostada de Atún y Aguacate*) con visor 360°, botón AR, badges de alérgenos y botón para añadir a la lista de pedido.
