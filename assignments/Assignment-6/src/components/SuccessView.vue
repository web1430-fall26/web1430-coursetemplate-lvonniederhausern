<!-- SuccessView.vue shown after final submission -->
<!-- SuccessView
Displayed after final submission
Thanks the user and summarizes what was submitted (at minimum their name or primary identifier)
Includes a "Start over" button that resets currentStep to 1 and clears form data -->
<script setup>
import { ref, } from 'vue';
//import {useRouter} from 'vue-router'
const formData = defineModel()
</script>

<template>
  <h3>Thank you for your submission!</h3>
  <p>Here is a summary of what you submitted:</p>
  <ul>
    <li><strong>Name:</strong> {{ formData.name }}</li>
    <li><strong>Email:</strong> {{ formData.email }}</li>
    <li><strong>Skills:</strong> {{ formData.skills }}</li>
    <li><strong>Interests:</strong> {{ formData.interests }}</li>
    <li><strong>Availability:</strong> {{ formData.day }} from {{ formData.startTime }} to {{ formData.endTime }}</li>
  </ul>
  <button @click="$emit('start-over')">Start Over</button>
</template>