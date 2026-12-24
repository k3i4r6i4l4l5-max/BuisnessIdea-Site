<template>
  <div class="brief-shell">
    <CursorRingBackground />
    <header class="brief-header"><Logo/><NuxtLink to="/" class="brief-close"><UIcon name="i-lucide-x"/> Закрыть бриф</NuxtLink></header>
    <main><slot/></main>
  </div>
</template>
