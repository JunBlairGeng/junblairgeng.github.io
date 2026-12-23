// A movie frame represents a fixed amount of simulated time, independent of playback speed.
for (const figure of document.querySelectorAll('.simulation')) {
  const video = figure.querySelector('video');
  const controls = figure.querySelector('.controls');
  const button = controls.querySelector('button');
  const slider = controls.querySelector('input');
  const clock = controls.querySelector('.clock');
  const fps = Number(figure.dataset.fps);
  const interval = Number(figure.dataset.interval);
  const title = video.getAttribute('aria-label').toLowerCase();

  function showFrame(index) {
    slider.value = index;
    const seconds = (slider.valueAsNumber * interval).toFixed(2);
    clock.textContent = seconds + ' s';
    slider.setAttribute('aria-valuetext', seconds + ' seconds');
  }

  function setAction(action) {
    button.textContent = action;
    button.setAttribute('aria-label', action + ' ' + title);
  }

  function tick() {
    if (video.paused) return;
    showFrame(Math.floor(video.currentTime * fps));
    requestAnimationFrame(tick);
  }

  button.addEventListener('click', () => {
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      video.play();
    } else {
      video.pause();
    }
  });
  video.addEventListener('play', () => {
    setAction('Pause');
    tick();
  });
  video.addEventListener('pause', () => setAction('Play'));
  video.addEventListener('ended', () => {
    showFrame(slider.max);
    setAction('Replay');
  });
  slider.addEventListener('input', () => {
    video.pause();
    setAction('Play');
    showFrame(slider.valueAsNumber);
    // Seek just inside the selected frame to avoid rounding back one frame.
    video.currentTime = (slider.valueAsNumber + 0.05) / fps;
  });

  showFrame(slider.valueAsNumber);
  video.controls = false;
  controls.hidden = false;
}
