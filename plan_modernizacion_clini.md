# Plan de Modernización y Renovación: Proyecto "Clini"

Este documento detalla el plan de investigación e implementación para actualizar y modernizar el sitio web de la clínica dental "Clini" (Linea Dental Studio).

## 1. Análisis del Estado Actual

### Estructura y Tecnologías
- **HTML**: Estructura de "Single Page Application" (SPA) básica.
- **Framework CSS**: Utiliza **MDB UI Kit** (basado en Bootstrap 5).
- **CSS Personalizado**: El archivo `custom.css` contiene variables CSS modernas pero mezcla clases de **UIkit** (`uk-`) que no parecen estar soportadas por el HTML actual (que usa clases de Bootstrap), lo que indica código legado o confuso.
- **Diseño**: Funcional pero genérico. Tipografía estándar (Roboto).
- **Rendimiento**: Carga librerías pesadas (MDB, FontAwesome) completas.

### Objetivos de la Modernización
- **Limpieza de Código**: Eliminar la mezcla de frameworks (Bootstrap vs UIkit).
- **Modernización Visual**: Adoptar una estética "Premium" y moderna (2025).
- **Rendimiento**: Mejorar la velocidad de carga (Core Web Vitals).
- **Mantenibilidad**: Usar una arquitectura basada en componentes.

---

## 2. Estrategia de Implementación

Basado en el documento *Recursos Web Gratuitos para Desarrollo Frontend.txt*, se proponen dos caminos. **Se recomienda la Opción A** para un resultado verdaderamente moderno y profesional.

### Opción A: Migración a "Next-Gen" (Recomendada)
- **Base**: **Astro** (para rendimiento extremo y cero JS por defecto) o **HTML5 + Tailwind CSS** (para simplicidad).
- **Estilos**: **Tailwind CSS** (Utilidad primero, estándar 2025).
- **Componentes**: **FlyonUI** o **Flowbite** (Componentes semánticos y accesibles).
- **Iconos**: **Tabler Icons** o **Hugeicons** (SVG, ligeros).

### Opción B: Refinamiento (Conservadora)
- **Base**: HTML5.
- **Estilos**: **Bootstrap 5** (Limpiando dependencias de MDB si es posible).
- **Componentes**: **Tabler** o **Start Bootstrap**.

---

## 3. Plan de Cambios y Recursos Visuales (Opción A - Tailwind)

A continuación, se detallan los elementos a renovar con ejemplos visuales específicos de los recursos analizados.

### 3.1. Paleta de Colores y Tipografía
Modernizar las variables CSS actuales hacia un sistema de diseño más vibrante.
- **Recurso**: **Uiverse.io** (para inspiración de micro-interacciones).
- **Tipografía**: Cambiar Roboto por **Inter** o **Outfit** (Google Fonts) para un look más "tech/clean".

### 3.2. Navbar (Barra de Navegación)
Hacerla flotante, con efecto "glassmorphism" (vidrio esmerilado).
- **Ejemplo Visual**: [Tailwind Navbar con Glassmorphism](https://codepen.io/search/pens?q=glassmorphism+navbar)
- **Componente Sugerido**: **Preline UI Navbar**.
    - *Link*: [Preline UI Navbars](https://preline.co/examples/navbars.html)

### 3.3. Hero Section (Sección Principal)
Reemplazar la imagen estática oscura por un diseño asimétrico con imagen de alta calidad y "Call to Action" claro.
- **Ejemplo Visual**: Hero con imagen a la derecha y texto a la izquierda, limpio.
- **Componente Sugerido**: **Tailblocks Hero**.
    - *Link*: [Tailblocks Hero Blocks](https://tailblocks.cc/) (Ver sección "Hero")
    - *Alternativa*: [Preline UI Hero](https://preline.co/examples/hero-sections.html)

### 3.4. Sección de Servicios (Cards)
Abandonar las "Cards" genéricas de Bootstrap. Usar tarjetas con efectos "Hover" suaves y sombras difusas.
- **Ejemplo Visual**: Tarjetas con iconos flotantes.
- **Componente Sugerido**: **FlyonUI Cards** o **Uiverse Cards**.
    - *Link*: [Uiverse Cards](https://uiverse.io/cards) (Buscar estilos minimalistas)
    - *Link*: [FlyonUI Features](https://flyonui.com/) (Ver componentes de "Features")

### 3.5. Testimonios
Mejorar el carrusel actual. Usar un diseño de "Grid" o un carrusel más fluido.
- **Ejemplo Visual**: Testimonios con avatares grandes y citas elegantes.
- **Componente Sugerido**: **Flowbite Testimonials**.
    - *Link*: [Flowbite Testimonials](https://flowbite.com/blocks/marketing/testimonials/)

### 3.6. Equipo (Team)
Fotos circulares o tarjetas limpias con redes sociales al pasar el mouse.
- **Ejemplo Visual**: [Tailwind Team Section](https://tailblocks.cc/) (Sección "Team")

### 3.7. Contacto y Footer
Formulario limpio y mapa integrado.
- **Componente Sugerido**: **Tailblocks Contact**.
    - *Link*: [Tailblocks Contact](https://tailblocks.cc/)
- **Iconos**: Usar **Tabler Icons** para teléfono, WhatsApp, etc.
    - *Link*: [Tabler Icons](https://tabler.io/icons)

### 3.8. Ilustraciones (Opcional)
Si se desea reemplazar fotos de stock por ilustraciones amigables.
- **Recurso**: **unDraw** (Tema médico/dental).
    - *Link*: [unDraw Health Illustrations](https://undraw.co/search)

---

## 4. Pasos de Ejecución

1.  **Configuración del Entorno**:
    - Inicializar proyecto con `npm create astro@latest` (o Vite).
    - Instalar Tailwind CSS.
2.  **Migración de Contenido**:
    - Copiar textos e imágenes de `clinica.html` a la nueva estructura.
3.  **Implementación de Componentes**:
    - Ir sección por sección reemplazando el código Bootstrap con las clases de Tailwind y los componentes seleccionados arriba.
4.  **Optimización**:
    - Asegurar que las imágenes estén en formato WebP.
    - Verificar accesibilidad y SEO.

## 5. Aprobación del Usuario

Por favor, revisa los enlaces de ejemplo. ¿Prefieres proceder con la **Opción A (Tailwind Moderno)** o mantenerte en la **Opción B (Bootstrap Clásico)**?
