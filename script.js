
/* =====================================
   ПОЛУЧАЕМ ЭЛЕМЕНТЫ
===================================== */

const scenes = {
    flight: document.getElementById("scene-flight"),
    envelope: document.getElementById("scene-envelope"),
    card: document.getElementById("scene-card")
};

const flightVideo = document.getElementById("flight-video");
const flightScene = document.getElementById("scene-flight");

const videoStart = document.getElementById("video-start");
const arriveButton = document.getElementById("arrive-button");

const envelope = document.getElementById("envelope");
const openEnvelopeButton = document.getElementById("open-envelope");

const instruction = document.getElementById("envelope-instruction");
const revealCardButton = document.getElementById("reveal-card");

const restartButton = document.getElementById("restart");


/* =====================================
   СОСТОЯНИЕ
===================================== */

let videoStarted = false;
let videoFailed = false;
let playAttemptInProgress = false;


/* =====================================
   ПЕРЕКЛЮЧЕНИЕ СЦЕН
===================================== */

function showScene(name) {

    Object.entries(scenes).forEach(([key, scene]) => {

        scene.classList.toggle(
            "is-active",
            key === name
        );

    });

}


/* =====================================
   ВИДЕО НАЧАЛО ВОСПРОИЗВОДИТЬСЯ
===================================== */

function onVideoPlaying() {

    videoStarted = true;
    videoFailed = false;

    flightScene.classList.remove(
        "video-needs-tap",
        "video-error",
        "video-loading",
        "video-finished"
    );

    flightScene.classList.add("video-playing");

    videoStart.disabled = false;

}


/* =====================================
   ВИДЕО ЗАКОНЧИЛОСЬ
===================================== */

function onVideoEnded() {

    /*
    Не удаляем video-playing.
    Надпись остаётся на экране.
    */

    flightScene.classList.add("video-finished");

    arriveButton.style.pointerEvents = "auto";

}


/* =====================================
   ОШИБКА ВИДЕО
===================================== */

function onVideoError() {

    videoFailed = true;
    videoStarted = false;

    flightScene.classList.remove(
        "video-playing",
        "video-finished",
        "video-loading"
    );

    flightScene.classList.add("video-error");

    videoStart.disabled = false;

    videoStart.innerHTML = `
        <span>Try again</span>
    `;

    console.log("Не удалось загрузить видео.");

}


/* =====================================
   ЗАПУСК ВИДЕО
===================================== */

async function startFlightVideo() {

    if (playAttemptInProgress || videoStarted) {
        return;
    }

    playAttemptInProgress = true;

    flightScene.classList.add("video-loading");

    videoStart.disabled = true;

    videoStart.innerHTML = `
        <span>Loading magic...</span>
    `;

    try {

        flightVideo.muted = true;

        if (flightVideo.ended) {
            flightVideo.currentTime = 0;
        }

        videoFailed = false;

        await flightVideo.play();

    } catch (error) {

        console.log("Ошибка воспроизведения:", error);

        flightScene.classList.remove("video-loading");

        videoStart.disabled = false;

        videoStart.innerHTML = `
            <span>Tap to begin</span>
        `;

    } finally {

        playAttemptInProgress = false;

    }

}


/* =====================================
   СОБЫТИЯ ВИДЕО
===================================== */

flightVideo.addEventListener(
    "playing",
    onVideoPlaying
);

flightVideo.addEventListener(
    "ended",
    onVideoEnded
);

flightVideo.addEventListener(
    "error",
    onVideoError
);


/* =====================================
   TAP TO BEGIN
===================================== */

videoStart.addEventListener("click", () => {

    startFlightVideo();

});


/* =====================================
   ПЕРЕХОД К КОНВЕРТУ
===================================== */

arriveButton.addEventListener("click", () => {

    showScene("envelope");

});


/* =====================================
   ОТКРЫТИЕ КОНВЕРТА
===================================== */

openEnvelopeButton.addEventListener("click", () => {

    if (envelope.classList.contains("is-open")) {
        return;
    }

    envelope.classList.add("is-open");

    instruction.textContent = "Письмо для тебя…";

    setTimeout(() => {

        revealCardButton.classList.remove("hidden");

        instruction.textContent =
            "Кажется, внутри кое-что особенное.";

    }, 1250);

});


/* =====================================
   ПЕРЕХОД К ОТКРЫТКЕ
===================================== */

revealCardButton.addEventListener("click", () => {

    showScene("card");

});


/* =====================================
   НАЧАТЬ ЗАНОВО
===================================== */

restartButton.addEventListener("click", () => {

    envelope.classList.remove("is-open");

    revealCardButton.classList.add("hidden");

    instruction.textContent =
        "Нажми на печать, чтобы открыть письмо";

    flightScene.classList.remove(
        "video-playing",
        "video-finished",
        "video-error",
        "video-loading"
    );

    videoStarted = false;
    videoFailed = false;
    playAttemptInProgress = false;

    flightVideo.pause();

    flightVideo.currentTime = 0;

    videoStart.disabled = false;

    videoStart.innerHTML = `
        <span>Tap to begin</span>
    `;

    showScene("flight");

});


// ФОНОВАЯ МУЗЫКА

const backgroundMusic = document.getElementById("background-music");

backgroundMusic.volume = 0.35;

document.getElementById("video-start").addEventListener("click", async () => {
    try {
        await backgroundMusic.play();
    } catch (error) {
        console.log("Не удалось запустить фоновую музыку:", error);
    }
});
