const sound = document.getElementById("introSound");

/* Safe sound play */
document.addEventListener("click", () => {
  sound.play();
}, { once: true });

/* HUD ROTATIONS */
anime({
  targets: '.multi',
  rotate: 360,
  duration: 22000,
  loop: true,
  easing: 'linear'
});

anime({
  targets: '.ticks',
  rotate: -360,
  duration: 9000,
  loop: true,
  easing: 'linear'
});

/* BLINK TEXT */
anime({
  targets: '.codechef-text',
  opacity: [
    { value: 1, duration: 800 },
    { value: 0.35, duration: 120 },
    { value: 1, duration: 400 }
  ],
  loop: true,
  easing: 'linear'
});

/* SMOOTH EXIT → HOME */
setTimeout(() => {
  anime({
    targets: '.hud',
    scale: [1, 1.25],
    opacity: [1, 0],
    duration: 1200,
    easing: 'easeInOutCubic'
  });

  anime({
    targets: '#intro',
    opacity: [1, 0],
    duration: 1400,
    delay: 200,
    easing: 'easeInOutSine',
    complete: () => {
      window.location.href = "main.html";
    }
  });
}, 6000);
