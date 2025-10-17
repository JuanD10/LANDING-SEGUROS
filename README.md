# 🚗 AutoProtec+ — Landing Page | Rojo Futurista Pro

> **Tipo de proyecto:** Propuesta visual (solo frontend)  
> **Tecnologías utilizadas:** HTML, CSS, JavaScript (sin frameworks)  
> **Modo:** Proyecto estático 100% Frontend con datos mockup (`data.js`)  
> **Autor:** Diseñado por **Juan Salas 🚀**

---

## 🎯 Propósito

Diseñar una **landing page moderna, futurista y responsiva** para una aseguradora ficticia llamada **AutoProtec+**, con un estilo **Cyber Red/Black** y animaciones dinámicas.

El objetivo principal es **simular la experiencia visual** de una plataforma de cotización de seguros vehiculares inteligentes, resaltando la **tecnología, confiabilidad y estilo premium**.

---

## 🧩 Estructura del Sitio

### 1. **Navbar (Menú Principal)**
- Logo: AutoProtec+
- Enlaces:
  - Inicio
  - Planes
  - Servicios (submenú):
    - Beneficios
    - Tecnología
    - Comparador
  - Opiniones
  - Contacto
- Botón destacado: **Cotiza**

### 2. **Hero Principal**
Texto principal:
> **Protección Inteligente — Respuesta en Tiempo Real**  
> AutoProtec+ combina asistencia inmediata, tecnología predictiva y planes flexibles con IA.

**Botones CTA:**  
[`Explorar Planes`] [`Ver Beneficios`]

**Diseño:**  
- Fondo animado con partículas rojas  
- Tipografía futurista (Orbitron)  
- Llamado a la acción con brillo dinámico

---

### 3. **Planes de Seguro**
| Plan | Cobertura | Precio Mensual | Beneficios |
|------|------------|----------------|-------------|
| **Básico** | Daños a terceros | $19.900 | Asistencia vial 24/7, gestión digital de siniestros |
| **Intermedio** | Robo y daños parciales | $34.900 | Auto sustituto, atención prioritaria |
| **Premium** | Cobertura total | $49.900 | IA predictiva, reparación inmediata, cobertura internacional |

Cada plan incluye un botón “**Cotizar**” que abre el formulario de contacto precargado con el plan elegido.

---

### 4. **Sección de Servicios Inteligentes**
- 🧠 **IA Predictiva:** Monitoreo constante de riesgos y mantenimiento preventivo.
- 🛠️ **Asistencia 24/7:** Soporte humano y digital con tiempos de respuesta inmediatos.
- 🚗 **Talleres Aliados:** Red nacional de reparación certificada con procesos digitales.

---

### 5. **Comparador de Planes**
El usuario puede cambiar entre los distintos planes y ver su información detallada sin recargar la página.  
Cada cambio activa una animación suave y muestra:
- Nombre del plan  
- Precio  
- Cobertura  
- Beneficios detallados  
- Opción para cotizar ese plan

---

### 6. **Opiniones (Testimonios)**
> ⭐⭐⭐⭐⭐  
> “Excelente servicio, atención inmediata y soporte humano de primera.”  
> — *Carlos M., Bogotá*

> ⭐⭐⭐⭐☆  
> “La IA me advirtió un fallo en mi auto antes de que ocurriera algo grave.”  
> — *Laura G., Medellín*

---

### 7. **Formulario de Cotización**
Formulario de demostración (mock frontend, sin backend real):

Campos:
- Nombre completo  
- Correo electrónico  
- Teléfono  
- Tipo de vehículo  
- Comentarios o interés  

**Al enviar:**  
> `alert("Cotización enviada (demo). Gracias — nos contactaremos pronto.")`

---

### 8. **Footer**
- Enlaces: Aviso de privacidad | Términos y condiciones  
- Redes sociales ficticias: Facebook | Instagram | LinkedIn  
- Créditos:
  > © 2025 AutoProtec+. Demo interactivo — **Rojo Futurista Pro**  
  > *Diseñado por Juan Salas 🚀*

---

## 🖌️ Paleta de Colores

| Elemento | Color | Hex |
|-----------|--------|------|
| Fondo principal | Negro carbón | `#0B0B0C` |
| Acento rojo principal | Rojo neón | `#FF0033` |
| Acento secundario | Rojo suave | `#FF4D5A` |
| Texto | Gris claro | `#E5E5E5` |
| Botones y CTA | Gradiente rojo | `linear-gradient(90deg, #FF0033, #FF4D5A)` |
| Tarjetas | Fondo vidrio oscuro | `rgba(255,255,255,0.05)` |

---

## 🔤 Tipografía

- **Título / Branding:** [Orbitron](https://fonts.google.com/specimen/Orbitron)  
- **Texto general:** [Inter](https://fonts.google.com/specimen/Inter)

---

## 🧠 Recomendaciones de Desarrollo

- Todo el contenido es **mock data** (no hay conexión real a API).  
- Separar el proyecto en los siguientes archivos:

/landing-seguros
│
├── index.html
├── styles.css
├── script.js
├── data.js
└── README.md


- Mantener animaciones suaves con CSS y canvas.  
- Optimizar para pantallas móviles (mobile-first).  
- Evitar recargas de página; toda la navegación es **SPA (Single Page App)** simulada con JS.

---

## ⚙️ data.js (mock data)

El archivo `data.js` contiene los datos falsos que alimentan las secciones:

```js
const PLANS = [
  { id: "basico", name: "Plan Básico", price: "$19.900 / mes", coverage: "Daños a terceros", desc: "Protección esencial...", extras: ["Asistencia vial 24/7", "Gestión digital de siniestros"] },
  { id: "intermedio", name: "Plan Intermedio", price: "$34.900 / mes", coverage: "Robo y daños parciales", desc: "Cobertura extendida...", extras: ["Auto sustituto", "Atención prioritaria"] },
  { id: "premium", name: "Plan Premium", price: "$49.900 / mes", coverage: "Cobertura total", desc: "Máxima protección...", extras: ["IA predictiva", "Reparación inmediata", "Cobertura internacional"] }
];
