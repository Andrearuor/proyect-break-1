import { renderFooter } from "./components/footer.js";
import {initBackgroundImages} from "./utils/background-Images.js";
import { initClock } from "./utils/digital-clock.js";
import { initWeather } from './utils/weather.js';
import { initLinks } from "./utils/link-generator.js";
import { initKeyGenerator} from "./utils/key-colect.js";


document.addEventListener("DOMContentLoaded", () => {
    initBackgroundImages();
    initClock();
    initWeather();
    initLinks();
    renderFooter();
    initKeyGenerator();
});