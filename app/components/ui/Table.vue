<script setup lang="ts">
defineProps<{ heads: string[] }>();
</script>
<template>
  <div class="scroll">
    <table>
      <thead>
        <tr>
          <th v-for="head in heads">{{ head }}</th>
        </tr>
      </thead>
      <tbody>
        <slot />
      </tbody>
    </table>
  </div>
</template>
