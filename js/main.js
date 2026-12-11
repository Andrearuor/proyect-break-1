import { renderFooter } from "./components/footer.js";
import {initBackgroundImages} from "./utils/background-images.js";
import { initClock } from "./utils/digital-clock.js";
import { initWeather } from './utils/weather.js';
import { initLinks } from "./utils/link-colect.js";
import { initKeyGenerator} from "./utils/key-generator.js";


document.addEventListener("DOMContentLoaded", () => {
    initBackgroundImages();
    initClock();
    initWeather();
    initLinks();
    renderFooter();
    initKeyGenerator();
});

// console.log("DOM cargado: iniciando módulos del dashboaard");