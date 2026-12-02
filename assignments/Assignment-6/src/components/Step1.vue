<!-- Step1.vue first input step -->
<!-- Each input step (Step1, Step2, Step3)
Has its own local form state managed with v-model bound to ref() values
Validates its own fields before emitting
Emits a 'next' event with its data when the user advances (do not mutate props)
Emits a 'back' event when the user goes back (no data needed)
Shows inline validation errors for required fields -->
<!-- Step 1 (contact/personal information):
Name field: non-empty
Email field: contains @ and .
At minimum one other required field of your choosing -->
<script setup>
import { ref } from 'vue';

const name = ref('');
const email = ref('');
</script>

<template>
  <h3>Step 1: Personal Information</h3>
  <form @submit.prevent="$emit('next', { name, email })">
    <div>
      <label for="name">Name:</label>
      <input id="name" v-model="name" required />
    </div>
    <div>
      <label for="email">Email:</label>
      <input id="email" v-model="email" type="email" required />
    </div>
    <button type="submit">Next</button>
  </form>
</template>