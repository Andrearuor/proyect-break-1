// import { HappyHours } from "../data/imagesData";
function formatTimeDate() {
    const now = new Date();
    // extraer hora
    const hour = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    // extraer fecha
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();

    const timeString = `${hour}:${minutes}:${seconds}`;
    const dateString = `${day}/${month}/${year}`;

    return {hourNumber: now.getHours(), minutesNumber: now.getMinutes(), timeString, dateString};
}

function getMessage(hours, minutes) {
    const totalMinutes = hours * 60 + minutes;

    if (totalMinutes > 0 && totalMinutes <= 7* 60) {
        return "Es hora de descansar. Apaga y sigue mañana";
    } else if (totalMinutes > 7 * 60 && totalMinutes <= 12 * 60){
        return "Buenos días, desayuna fuerte y a darle al código";
    } else if (totalMinutes > 12 * 60 && totalMinutes <=14 *60) {
        return "Echa un rato más pero no olvides comer";
    } else if (totalMinutes > 14 * 60 && totalMinutes <= 16 * 60) {
        return "Espero que hayas comido";
    } else if (totalMinutes > 16 * 60 && totalMinutes <= 18 * 60) {
        return "Buenas tardes, el último empujón";
    } else if (totalMinutes > 18 * 60 && totalMinutes <= 22 * 60) {
        return "Esto ya son horas extras... piensa en parar pronto";
    } else {
        return "Buenas noches, es hora de pensar en parar y descansar";
    }
}
// tras consultar Mdn, he visto que el uso de switch se considera mejor para estos casos en los que el else if es tan extenso
// function getMessage(hours, minutes) {
//     const totalMinutes = hours * 60 + minutes;
//     let response = '';
//     switch (true) {
//         case (totalMinutes > 0 && totalMinutes <= 7* 60):
//             response = "Es hora de descansar. Apaga y sigue mañana";
//             break;
//         case (totalMinutes > 7 * 60 && totalMinutes <= 12 * 60):
//             response = "Buenos días, desayuna fuerte y a darle al código";
//             break;
//         case (totalMinutes > 12 * 60 && totalMinutes <=14 *60):
//             response = "Echa un rato más pero no olvides comer";
//             break;
//         case (totalMinutes > 14 * 60 && totalMinutes <= 16 * 60):
//             response = "Espero que hayas comido";
//             break;
//         case (totalMinutes > 16 * 60 && totalMinutes <= 18 * 60):
//             response = "Buenas tardes, el último empujón";
//             break;
//         case (totalMinutes > 18 * 60 && totalMinutes <= 22 * 60):
//             response = "Esto ya son horas extras... piensa en parar pronto";
//             break;
//         default: 
//             response = "Buenas noches, es hora de pensar en parar y descansar";
//             break;
//     }
//     return response;
// }

export function initClock() {
    const timeEl = document.getElementById("clock-time");
    const dateEl = document.getElementById("clock-date");
    const messageEl = document.getElementById("clock-message");

    if (!timeEl || !dateEl) return;

    function updateClock() {
        const { hourNumber, minutesNumber, timeString, dateString } = formatTimeDate();

        timeEl.textContent = timeString;
        dateEl.textContent = dateString;
        
        if (messageEl) {
            messageEl.textContent = getMessage(hourNumber, minutesNumber);
        }
        // console.log("Reloj:", timeString, dateString, "| Frase:", getMessage(hourNumber, minutesNumber));
    }

    updateClock();
    setInterval(updateClock, 1000);
}