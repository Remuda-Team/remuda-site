<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { links } from '../../../data/links.ts';
import { menu } from '../menu.ts';

const dialog = ref<HTMLDialogElement>();
// The button needs the script. Without it, the footer has the same links.
const running = ref(false);
const close = () => dialog.value?.close();
let wide: MediaQueryList | undefined;
const closeWhenWide = (event: MediaQueryListEvent) => { if (event.matches) close(); };

onMounted(() => {
  running.value = true;
  wide = matchMedia('(min-width: 801px)');
  wide.addEventListener('change', closeWhenWide);
});
onUnmounted(() => wide?.removeEventListener('change', closeWhenWide));
</script>

<template>
  <div class="phone">
    <button type="button" class="open" :class="{ running }" aria-haspopup="dialog" @click="dialog?.showModal()">Menu</button>
    <dialog ref="dialog" class="panel riders" aria-label="Menu">
      <button type="button" class="close" @click="close">Close</button>
      <a v-for="item in menu" :key="item.link" :href="item.link" @click="close">{{ item.text }}</a>
      <a class="discord-button" :href="links.discord">Discord</a>
    </dialog>
  </div>
</template>

<style scoped>
.phone { display: none; }
button { height: 44px; padding: 0 14px; font-size: 17px; font-weight: 500; color: var(--bone); }
.open { visibility: hidden; }
.open.running { visibility: visible; }
.panel {
  position: fixed; inset: 0; width: 100vw; max-width: none; height: 100dvh; max-height: none; border: 0;
  padding: 88px var(--pad) 32px; overflow-y: auto; background-color: var(--ink); color: var(--bone);
}
.panel { flex-direction: column; }
.panel[open] { display: flex; }
.panel a:not(.discord-button) { padding: 8px 0; font: 700 clamp(40px, 12vw, 64px)/1 var(--display); }
.panel .discord-button { justify-content: center; margin-top: auto; height: 56px; border-radius: 28px; font-size: 19px; }
.close { position: absolute; top: 14px; right: 14px; }
@media (max-width: 800px) { .phone { display: block; } }
</style>
<style>
html:has(.panel[open]) { overflow: hidden; }
</style>
