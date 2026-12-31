<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

// Dust in the evening light. Stops when out of view, and never starts with reduced motion.
const canvas = ref<HTMLCanvasElement>();
let request = 0;
let observer: IntersectionObserver | undefined;

onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const element = canvas.value!;
  const paint = element.getContext('2d')!;
  const motes = Array.from({ length: innerWidth > 800 ? 70 : 32 }, () => ({
    x: Math.random(), y: Math.random(), size: 0.6 + Math.random() ** 3 * 2.4,
    speed: 0.006 + Math.random() * 0.016, phase: Math.random() * 6.28,
  }));
  let last = 0;

  function frame(time: number) {
    const elapsed = Math.min(50, time - last) / 1000;
    last = time;
    const density = Math.min(2, devicePixelRatio);
    const width = Math.round(element.clientWidth * density);
    const height = Math.round(element.clientHeight * density);
    if (element.width !== width || element.height !== height) Object.assign(element, { width, height });
    paint.clearRect(0, 0, width, height);
    paint.fillStyle = '#ffc890';
    for (const mote of motes) {
      mote.x = (mote.x + mote.speed * elapsed) % 1;
      const sway = Math.sin(time / 2600 + mote.phase);
      paint.globalAlpha = (0.28 + 0.22 * Math.sin(time / 1700 + mote.phase * 2)) * Math.min(1, mote.x * 8, (1 - mote.x) * 8);
      paint.beginPath();
      paint.arc(mote.x * width, (mote.y + sway * 0.012) * height, mote.size * density, 0, 6.29);
      paint.fill();
    }
    request = requestAnimationFrame(frame);
  }
  observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(request);
    if (entry.isIntersecting) request = requestAnimationFrame(time => { last = time; frame(time); });
  });
  observer.observe(element);
});
onUnmounted(() => {
  observer?.disconnect();
  cancelAnimationFrame(request);
});
</script>

<template><canvas ref="canvas" aria-hidden="true" /></template>

<style scoped>
canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
