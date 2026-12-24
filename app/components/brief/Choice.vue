<script setup lang="ts">
import { Users, TrendingUp, Megaphone, Rocket, Lightbulb, MessageCircle } from "lucide-vue-next";
const icons = { "i-lucide-users": Users, "i-lucide-trending-up": TrendingUp, "i-lucide-megaphone": Megaphone, "i-lucide-rocket": Rocket, "i-lucide-lightbulb": Lightbulb, "i-lucide-message-circle": MessageCircle };
const props = defineProps<{ label: string; options: { title: string; value: string; text?: string; icon?: string }[] }>();
const model = defineModel<string>({ required: true });
</script>
<template>
  <fieldset class="brief-choices" :aria-label="props.label">
    <label v-for="(option, i) in options" :key="option.value" class="brief-choice" :class="{ selected: model === option.value }" :style="{ '--choice-index': i }">
      <input v-model="model" type="radio" :name="props.label" :value="option.value" required />
      <component v-if="option.icon" :is="icons[option.icon as keyof typeof icons]" class="choice-icon"/>
      <span class="choice-copy"><strong>{{ option.title }}</strong><span v-if="option.text">{{ option.text }}</span></span>
      <UIcon v-if="model === option.value" name="i-lucide-check-circle-2" class="choice-check"/>
    </label>
  </fieldset>
</template>

