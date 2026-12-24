<script setup lang="ts">
defineProps<{ index: number }>();
</script>
<template>
  <svg
    viewBox="0 0 120 120"
    aria-hidden="true"
    class="mark"
    fill="none"
    stroke="currentColor"
    stroke-width="3"
  >
    <g v-if="index === 0">
      <path
        v-for="n in 8"
        :key="n"
        :d="'M' + (6 + n * 6) + ' 8v94l22-28h41Z'"
      />
    </g>
    <g v-else-if="index === 1">
      <circle v-for="n in 7" :key="n" :cx="35 + n * 3.5" cy="60" :r="n * 7" />
    </g>
    <g v-else-if="index === 2">
      <ellipse
        v-for="n in 8"
        :key="n"
        cx="60"
        cy="60"
        rx="52"
        ry="18"
        :transform="'rotate(' + 22.5 * n + ' 60 60)'"
      />
    </g>
    <g v-else-if="index === 3">
      <path
        v-for="n in 8"
        :key="n"
        :d="'M8 ' + (108 - n * 7) + 'L108 ' + (80 - n * 9) + 'v32'"
      />
    </g>
    <g v-else-if="index === 4">
      <rect
        v-for="n in 10"
        :key="n"
        x="22"
        y="22"
        width="76"
        height="76"
        :transform="'rotate(' + 9 * n + ' 60 60)'"
      />
    </g>
    <text
      v-else-if="index === 5"
      x="0"
      y="94"
      font-size="100"
      letter-spacing="-9"
      stroke="none"
      fill="currentColor"
    >
      Aa
    </text>
    <g v-else-if="index === 6">
      <path
        v-for="n in 9"
        :key="n"
        :d="'M' + 12 * n + ' 108v-' + n * 10"
        stroke-width="7"
      />
    </g>
    <g v-else>
      <path
        v-for="n in 8"
        :key="n"
        :d="'M6 ' + (52 + n * 7) + 'L60 ' + 7 * n + 'l54 52'"
      />
    </g>
  </svg>
</template>
