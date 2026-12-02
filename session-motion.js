import { gsap } from 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/index.js';
import { Flip } from 'https://cdn.jsdelivr.net/npm/gsap@3.15.1/Flip.js';

gsap.registerPlugin(Flip);

window.gymtrackSessionTransition = (source, open) => {
  const state = Flip.getState(source);
  const target = open();
  if (target) Flip.from(state, {
    targets: target,
    duration:.34,
    ease:'power2.out',
    scale:true
  });
};
