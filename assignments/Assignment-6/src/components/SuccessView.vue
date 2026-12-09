<!-- SuccessView.vue shown after final submission -->
<!-- SuccessView
Displayed after final submission
Thanks the user and summarizes what was submitted (at minimum their name or primary identifier)
Includes a "Start over" button that resets currentStep to 1 and clears form data -->
<script setup>
import { ref, } from 'vue';
defineProps({ data: { type: Object, required: true } });
const emit = defineEmits(["reset"]);
const formData = defineModel();
</script>

<template>
  <h3 id="step-intro">{{ data.name }}, thank you for your submission!</h3>
  <button @click="emit('reset')">Reset</button>
</template>