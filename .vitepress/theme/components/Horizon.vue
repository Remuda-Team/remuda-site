<template>
  <!-- The ridge from the opening, to close off pages that have little on them. -->
  <picture class="horizon">
    <source media="(max-width: 800px)" srcset="/art/mid-phone.webp">
    <img src="/art/mid-2000.webp" srcset="/art/mid-1440.webp 1440w, /art/mid-2000.webp 2000w, /art/mid-2688.webp 2688w" sizes="100vw" alt="" decoding="async">
  </picture>
</template>

<style scoped>
.horizon { display: block; margin-top: auto; height: clamp(200px, 44vh, 520px); mask-image: linear-gradient(#000 45%, transparent); }
.horizon img { width: 100%; height: 100%; max-width: none; object-fit: cover; object-position: 50% 82%; }
</style>
