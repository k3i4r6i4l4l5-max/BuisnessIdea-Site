<script setup lang="ts">
import { mountCursorRingField } from "~/utils/cursorRingField";

const canvas = ref<HTMLCanvasElement>();
let stop: (() => void) | undefined;
let preference: MediaQueryList | undefined;

function updateMotion() {
  stop?.();
  stop = undefined;
  if (canvas.value && !preference?.matches) {
    stop = mountCursorRingField(canvas.value);
  }
}

onMounted(() => {
  preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  preference.addEventListener("change", updateMotion);
  updateMotion();
});

onBeforeUnmount(() => {
  preference?.removeEventListener("change", updateMotion);
  stop?.();
});
</script>

<template>
  <canvas ref="canvas" class="ring-background" aria-hidden="true" />
</template>

<style scoped>
.ring-background {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
  opacity: 0.62;
}

@media (prefers-reduced-motion: reduce) {
  .ring-background {
    display: none;
  }
}
</style>
