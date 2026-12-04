document.querySelectorAll('.wave-player').forEach(function(player) {
    const audio = player.querySelector('audio');
    const controls = player.querySelector('.wave-controls');
    const play = player.querySelector('.wave-play');
    const seek = player.querySelector('.wave-seek');
    const progress = player.querySelector('.wave-progress');
    const current = player.querySelector('.wave-current');
    const duration = player.querySelector('.wave-duration');
    function time(seconds) {
        if (!Number.isFinite(seconds)) return '0:00';
        return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
    }
    function update() {
        current.textContent = time(audio.currentTime);
        duration.textContent = time(audio.duration);
        const fraction = audio.duration > 0 ? audio.currentTime / audio.duration : 0;
        seek.value = fraction * 1000;
        progress.style.width = fraction * 100 + '%';
        seek.setAttribute('aria-valuetext', time(audio.currentTime));
    }
    function updateButton() {
        play.textContent = audio.paused ? '▶' : '❚❚';
        play.setAttribute('aria-label', audio.paused ? 'Play' : 'Pause');
    }
    play.addEventListener('click', function() {
        if (audio.paused) audio.play().catch(function() { audio.hidden = false; controls.hidden = true; });
        else audio.pause();
    });
    seek.addEventListener('input', function() {
        if (Number.isFinite(audio.duration)) audio.currentTime = seek.value / 1000 * audio.duration;
        update();
    });
    ['loadedmetadata', 'durationchange', 'timeupdate', 'ended'].forEach(function(event) { audio.addEventListener(event, update); });
    ['play', 'pause', 'ended'].forEach(function(event) { audio.addEventListener(event, updateButton); });
    audio.hidden = true;
    controls.hidden = false;
    update();
});
