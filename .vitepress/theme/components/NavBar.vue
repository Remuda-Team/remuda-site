<script setup lang="ts">
import { useData } from 'vitepress';
import { ref } from 'vue';
import { links } from '../../../data/links.ts';
import { navLogoOpacity, sceneHeight } from '../../../lib/scene.ts';
import { menu } from '../menu.ts';
import { onScrollFrame } from '../scroll.ts';
import PhoneMenu from './PhoneMenu.vue';

const props = defineProps<{ overScene: boolean }>();
const { page } = useData();
const here = (link: string) => (link === `/${page.value.relativePath.replace(/\.md$/, '')}` ? 'page' : undefined);
const gathered = ref(false);
const logo = ref(props.overScene ? 0 : 1);
const running = ref(false);

onScrollFrame(scrollY => {
  running.value = true;
  gathered.value = scrollY > 40;
  if (props.overScene) logo.value = navLogoOpacity(scrollY, sceneHeight(window.innerHeight));
});
</script>

<template>
  <div class="veil" :class="{ gathered }" />
  <nav class="bar" :class="{ gathered, solid: !overScene, running }" aria-label="Main">
    <a class="home" href="/" aria-label="Remuda home" :style="{ opacity: logo, visibility: logo ? 'visible' : 'hidden' }">
      <img src="/art/logo-nav.webp" width="342" height="81" alt="">
    </a>
    <div class="links">
      <a v-for="item in menu" :key="item.link" class="wide" :href="item.link" :aria-current="here(item.link)">{{ item.text }}</a>
      <PhoneMenu />
      <a class="discord" :href="links.discord">Discord</a>
    </div>
  </nav>
</template>

<style scoped>
/* Softens what scrolls past in the gap around the gathered bar, so it never competes with the links. */
.veil {
  position: fixed; z-index: 9; inset: 0 0 auto; height: 104px; pointer-events: none; opacity: 0; transition: opacity .5s;
  backdrop-filter: blur(9px); mask-image: linear-gradient(#000 45%, transparent);
}
.veil.gathered { opacity: 1; }
.bar {
  --ease: cubic-bezier(.22, 1, .36, 1);
  position: absolute; z-index: 10; top: 0; left: 50%; transform: translateX(-50%);
  display: flex; align-items: center; justify-content: space-between; gap: 24px;
  width: 100%; height: 68px; padding: 0 var(--pad);
  transition: background .5s, width .7s var(--ease), top .7s var(--ease), height .7s var(--ease),
    border-radius .7s var(--ease), padding .7s var(--ease), box-shadow .7s var(--ease);
}
/* Without the script the bar stays at the top of the page, where it is readable. */
.bar.running { position: fixed; }
.bar.solid { background: var(--ink); }
.bar.gathered {
  top: 14px; width: min(1040px, calc(100% - 28px)); height: 60px; padding: 0 9px 0 28px; border-radius: 30px;
  background: var(--ink); box-shadow: 0 10px 30px rgba(0, 0, 0, .35), inset 0 0 0 1px var(--rule);
}
.home img { display: block; width: 114px; height: 27px; }
.links { display: flex; align-items: center; gap: 30px; font-size: 17px; font-weight: 500; }
.wide { text-decoration: underline transparent; text-decoration-thickness: 2px; text-underline-offset: 7px; transition: text-decoration-color .2s; }
.wide:hover, .wide[aria-current] { text-decoration-color: currentColor; }
.discord {
  display: flex; align-items: center; height: 42px; padding: 0 20px; border-radius: 21px;
  background: var(--red); color: #fff; font-weight: 600; transition: background .2s;
}
.discord:hover { background: #cc3027; }
@media (max-width: 800px) {
  .bar, .bar.gathered { padding: 0 9px 0 20px; }
  .links { gap: 6px; }
  .wide { display: none; }
}
@media (prefers-reduced-motion: reduce) { .bar { transition: none; } }
</style>
