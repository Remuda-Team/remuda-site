<script setup lang="ts">
import { definition } from '../../../data/definition.ts';
</script>

<template>
  <section class="definition" aria-labelledby="remuda-word">
    <div class="entry">
      <h2 id="remuda-word"><dfn>{{ definition.word }}</dfn></h2>
      <p class="grammar"><span aria-hidden="true">{{ definition.sound }}</span> {{ definition.kind }}</p>
    </div>
    <div class="sense">
      <p class="meaning">{{ definition.meaning }}</p>
      <p class="origin">{{ definition.origin }}</p>
      <p class="why">{{ definition.why }}</p>
    </div>
  </section>
</template>

<style scoped>
/* Set like a dictionary entry: the word hangs in the margin, its meaning beside it. */
.definition {
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 0 clamp(32px, 5vw, 88px);
  margin: 0 var(--pad) clamp(96px, 12vw, 180px); padding-top: clamp(28px, 3vw, 44px); border-top: 6px double #6f6b63;
}
h2 { font: 700 clamp(72px, 10vw, 168px)/.8 var(--display); letter-spacing: -.025em; }
dfn { font-style: normal; }
.grammar { margin-top: clamp(18px, 1.8vw, 28px); font-size: 18px; color: var(--dust); }
.grammar span { margin-right: 10px; }
.meaning { max-width: 26em; font: 700 clamp(27px, 2.5vw, 40px)/1.12 var(--display); letter-spacing: -.008em; text-wrap: pretty; }
.origin { margin-top: 14px; color: var(--dust); }
.why { max-width: 56ch; margin-top: clamp(24px, 2.6vw, 40px); font-size: clamp(18px, 1.3vw, 20px); color: #bab7ae; text-wrap: pretty; }
@media (max-width: 800px) { .definition { grid-template-columns: 1fr; row-gap: 26px; } }
</style>
