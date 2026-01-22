# 🦸‍♂️ Comic Roadmap - Guía de Lectura

![Project Status](https://img.shields.io/badge/Status-En%20Desarrollo-blue?style=for-the-badge) ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Comic Roadmap** es una Single Page Application (SPA) diseñada para solucionar uno de los problemas más grandes de los lectores de cómics: **el orden de lectura**.

Esta aplicación consume datos de la **Metron API** para generar hojas de ruta (roadmaps) cronológicas, permitiendo a los usuarios explorar arcos argumentales complejos y saber exactamente qué número leer a continuación.

🔗 **Demo:** [Insertar Link de Vercel/Netlify Aquí]

---

## 🚀 Características Principales

* **Exploración de Arcos:** Navegación fluida entre grandes eventos (ej. *Crisis en Tierras Infinitas*, *Flashpoint*).
* **Detalle de Issues:** Información detallada de cada número, incluyendo portada, sinopsis, fecha de publicación y créditos.
* **Routing Moderno:** Implementación de **React Router v7** para una gestión de rutas dinámica y optimizada.
* **Performance:** Construido sobre **Vite**, garantizando tiempos de carga casi instantáneos.

---

## 🛠 Stack Tecnológico

Este proyecto utiliza las versiones más recientes del ecosistema React para asegurar longevidad y performance:

* **Core:** [React v19](https://react.dev/) - Utilizando las últimas mejoras del framework.
* **Build Tool:** [Vite](https://vitejs.dev/) - Entorno de desarrollo de próxima generación.
* **Routing:** [React Router v7](https://reactrouter.com/) - Manejo de navegación y carga de datos.
* **Data Fetching:** Integración asíncrona con [Metron API](https://metron.cloud/).
* **Estilos:** CSS Modules / CSS3 moderno con variables nativas.

---

## 📸 Capturas de Pantalla

| Home / Buscador | Detalle del Arco |
|:---:|:---:|
| ![Home Preview](https://via.placeholder.com/400x200?text=Home+Preview) | ![Detail Preview](https://via.placeholder.com/400x200?text=Arc+Detail) |

---

## 🔧 Instalación y Despliegue Local

Sigue estos pasos para correr el proyecto en tu máquina local:

1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/sEENKS2/Comic-Reading-Order.git](https://github.com/sEENKS2/Comic-Reading-Order.git)
    cd Comic-Reading-Order
    ```

2.  **Instalar dependencias:**
    ```bash
    npm install
    ```

3.  **Configurar Variables de Entorno:**
    Crea un archivo `.env` en la raíz del proyecto y agrega tus credenciales de Metron (si aplica):
    ```env
    VITE_API_URL=[https://metron.cloud/api/](https://metron.cloud/api/)
    # VITE_API_KEY=tu_clave_aqui (si la API lo requiere en el futuro)
    ```

4.  **Ejecutar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```

5.  **Abrir en el navegador:**
    Visita `http://localhost:5173/` para ver la app.

---

## 📂 Estructura del Proyecto

```text
src/
├── assets/        # Imágenes y recursos estáticos
├── pages/         # Vistas principales (Home, ArcDetail, IssueDetail)
├── services/      # Lógica de conexión con APIs (metronAPI.js)
├── App.jsx        # Componente raíz y configuración de rutas
└── main.jsx       # Punto de entrada de React

🤝 Créditos y API
Los datos de los cómics son provistos por Metron, una base de datos de cómics abierta y comunitaria.