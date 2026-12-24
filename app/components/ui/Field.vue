<script setup lang="ts">
defineOptions({ inheritAttrs: false });
const props = defineProps<{
  label: string;
  area?: boolean;
  optional?: boolean;
}>();
const model = defineModel<string | number>();
const message = ref("");
const valid = ref(false);
function validate(e: Event) {
  const field = e.target as HTMLInputElement | HTMLTextAreaElement;
  if (props.area)
    field.setCustomValidity(
      !props.optional && !field.value.trim() ? "Заполните поле" : "",
    );
  if (e.type === "input" && !message.value) {
    valid.value = false;
    return;
  }
  if (e.type === "invalid") {
    e.preventDefault();
    if (field.form?.querySelector(":invalid") === field) field.focus();
  }
  const state = field.validity;
  valid.value = state.valid && !!field.value.trim();
  message.value = state.valid
    ? ""
    : state.valueMissing || state.customError
      ? "Заполните поле"
      : state.patternMismatch
        ? "Проверьте формат"
        : "Проверьте число";
}
</script>
<template>
  <UFormField
    :label="label"
    :error="message || undefined"
    :class="{ 'is-valid': valid }"
    class="checked-field"
    @focusout="validate"
    @invalid.capture="validate"
    @input="validate"
    ><UTextarea
      v-if="area"
      v-model.trim="model"
      :required="!optional"
      :rows="3"
      v-bind="$attrs" /><UInput
      v-else
      v-model.trim="model"
      :required="!optional"
      pattern=".*\S.*"
      v-bind="$attrs"
  /></UFormField>
</template>
