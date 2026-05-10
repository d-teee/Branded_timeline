import lottie from 'lottie-web';

export function loadLottie({ container, src, loop = true, autoplay = true, speed = 1 }) {
  const anim = lottie.loadAnimation({
    container,
    renderer: 'svg',
    loop,
    autoplay,
    path: src,
  });

  if (speed !== 1) anim.setSpeed(speed);

  return anim;
}

export function destroyLottie(anim) {
  if (anim) anim.destroy();
}
