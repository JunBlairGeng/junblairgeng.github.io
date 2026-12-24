// The media clock measures playback. The simulation clock follows the source frames.
function videoTime(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

for (const player of document.querySelectorAll('.player')) {
  const video = player.querySelector('video');
  const controls = player.querySelector('.controls');
  const toggle = controls.querySelector('.toggle');
  const slider = controls.querySelector('input');
  const elapsed = controls.querySelector('.elapsed');
  const clock = controls.querySelector('.clock');
  const speed = controls.querySelector('select');
  const expand = controls.querySelector('.expand');
  const fps = Number(player.dataset.fps);
  const interval = Number(player.dataset.interval);
  const last = Number(slider.max);
  const title = video.getAttribute('aria-label').toLowerCase();
  let animation, idleTimer, resumeAfterSeek;

  function showFrame(frame) {
    const seconds = (frame * interval).toFixed(2);
    slider.value = frame;
    slider.style.setProperty('--played', (100 * frame / last) + '%');
    slider.setAttribute('aria-valuetext', seconds + ' seconds of simulated time');
    elapsed.textContent = videoTime(frame / fps);
    clock.textContent = 't = ' + seconds + ' s';
  }

  function update() {
    showFrame(Math.min(last, Math.floor(video.currentTime * fps)));
    if (!video.paused) animation = requestAnimationFrame(update);
  }

  function reveal() {
    clearTimeout(idleTimer);
    player.classList.remove('idle');
    if (!video.paused) idleTimer = setTimeout(() => player.classList.add('idle'), 2000);
  }

  function syncPlayback() {
    const action = video.ended ? 'Replay' : video.paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', action + ' ' + title);
    toggle.title = action + ' (k)';
    player.dataset.state = video.ended ? 'ended' : video.paused ? 'paused' : 'playing';
    cancelAnimationFrame(animation);
    update();
    reveal();
  }

  function togglePlayback() {
    if (video.paused) video.play();
    else video.pause();
  }

  function seek(frame) {
    // Seek just inside a frame so rounding cannot select its predecessor.
    video.currentTime = (frame + 0.05) / fps;
    showFrame(frame);
  }

  function updateSize() {
    const label = document.fullscreenElement === player ? 'Exit fullscreen'
      : player.classList.contains('expanded') ? 'Exit full window' : 'Fullscreen';
    expand.setAttribute('aria-label', label);
    expand.title = label + ' (f)';
    reveal();
  }

  // Embedded browsers can limit fullscreen to the current tab.
  function toggleWindow() {
    player.classList.toggle('expanded');
    updateSize();
  }

  function fullscreen() {
    if (document.fullscreenElement === player) document.exitFullscreen();
    else if (player.classList.contains('expanded')) toggleWindow();
    else if (document.fullscreenEnabled) player.requestFullscreen().catch(toggleWindow);
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
    else toggleWindow();
  }

  player.addEventListener('click', event => {
    if (event.target === player || event.target.closest('.plot-frame') ||
        event.target.closest('.toggle') || player.dataset.state === 'ready') {
      toggle.focus({preventScroll: true});
      togglePlayback();
    }
  });
  video.addEventListener('play', () => {
    for (const other of document.querySelectorAll('.player video')) {
      if (other !== video) other.pause();
    }
    syncPlayback();
  });
  video.addEventListener('pause', syncPlayback);
  video.addEventListener('ended', syncPlayback);
  video.addEventListener('seeked', syncPlayback);
  player.addEventListener('pointermove', reveal);
  player.addEventListener('focusin', reveal);

  slider.addEventListener('pointerdown', () => {
    resumeAfterSeek = !video.paused;
    video.pause();
  });
  slider.addEventListener('input', () => seek(slider.valueAsNumber));
  slider.addEventListener('pointerup', () => {
    if (resumeAfterSeek) video.play();
  });
  speed.addEventListener('change', () => {
    video.playbackRate = Number(speed.value);
  });
  expand.addEventListener('click', fullscreen);
  player.addEventListener('fullscreenchange', updateSize);

  player.addEventListener('keydown', event => {
    if (event.key === 'Escape' && player.classList.contains('expanded')) {
      toggleWindow();
      return;
    }
    if (event.target === speed || event.altKey || event.metaKey || event.ctrlKey) return;
    const key = event.key.toLowerCase();
    if (key === 'k' || (key === ' ' && event.target !== expand)) {
      togglePlayback();
    } else if (key === 'f') {
      fullscreen();
    } else if ((key === 'arrowleft' || key === 'arrowright') && player.dataset.state !== 'ready') {
      video.pause();
      const next = slider.valueAsNumber + (key === 'arrowleft' ? -1 : 1);
      seek(Math.max(0, Math.min(last, next)));
    } else return;
    event.preventDefault();
    reveal();
  });

  controls.querySelector('.duration').textContent = videoTime((last + 1) / fps);
  video.controls = false;
  player.dataset.state = 'ready';
  controls.hidden = false;
}
