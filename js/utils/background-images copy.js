import {imagesData} from "../data/imagesData.js";

export function initBackgroundImages() {
    if (!imagesData || imagesData.length === 0) return;

    let currentIndex = Math.floor(Math.random() * imagesData.length);

const setBackgroundImage = (i) => {
    document.body.style.backgroundImage = `url(${imagesData[i]})`;
};

setBackgroundImage(currentIndex);

setInterval(() => {
    currentIndex = (currentIndex + 1) % imagesData.length;
    setBackgroundImage(currentIndex);
}, 15000);
}
