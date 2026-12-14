*DASHBOARD INTERACTIVO - PROYECT BREAK 1*

Un panel de control (Dashborad) web personal e interactivo, integra cuatro módulos independientes y dinámicos, combinando diseño responsive, manipulación DOM y asincronías con JavaScript.

DESCRIPCIÓN DEL PROYECTO

Este proyecto es una página web modular diseñada para ofrecer acceso centralizado a cuatro herramientas independientes, además de contar con un sistema dinámico de fondos de pantalla, a modo de carrusel aleatorio. Cada widgeet funciona de manera totalmente autónoma en su propia página HTML individual y, al mismo tiempo, todos se integran en el 'index.html' creando el dashboard principal.

FUNCIONALIDADES Y MÓDULOS (WIDGETS)

1. Reloj digital 24h + Fecha
- Muestra la hora en tiempo real con formato 24h.
- Formateo dinámico de fecha completa (día, mes y año).

2. Estación meteorológica
- Consulta el clima en tiempo real mediante peticiones asíncronas ( `fetch` + `async/await`) a la API de WeatherAPI.
- Muestra la temperatura, la condición climática y el icono representativo. 

3. Creador de contraseñas seguras
- Generador personalizado de claves robustas ajustando la longitud hasta 15 caracteres de distintos tipos.

4. Listado de links de interés
- Gestor de enlaces rápidos a recursos útiles y sitios favoritos.


ESTRUCTURA DEL PROYECTO

proyect-break-1/ 
├── README.md                  # Descripción del proyecto
├── index.html                 # Dashboard principal que integra todos los widgets 
├── reloj.html                 # Vista independiente del Reloj Digital y Fecha 
├── weather.html               # Vista independiente de la Estación Meteorológica 
├── key.html                   # Vista independiente del Generador de Contraseñas 
├── links.html                 # Vista independiente del Listado de Enlaces 
│ 
├── css/ 
│ 
  ├── reset.css                # Normalización de estilos globales 
  │ 
  └── styles.css               # Estilos generales, layout grid/flex y temas visuales 
│ 
└── js/ 
  ├── main.js                  # Inicializador principal (inyección y control global) 
  ├── data/ 
  │   └── imagesData.js        # Repositorio de datos para imágenes de fondo 
  ├── components/ 
  │   └── footer.js            # Renderizado de footer único 
  └── utils/ 
    ├── digital-clock.js       # Lógica y temporizador del reloj digital 
    ├── weather.js             # Consumo asíncrono de la API meteorológica 
    ├── key-generator.js       # Lógica de generación de contraseñas seguras 
    └── link-colect.js         # Renderizado dinámico de enlaces de interés
    └── background-images.js   # Lógica de background dinámico
