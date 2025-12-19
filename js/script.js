document.querySelectorAll('.preview').forEach(video => {
    video.addEventListener('mouseenter', () => {
        video.play();
    });
    video.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0; // facultatif : remet la vidéo au début
    });
})