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
<!-- <script setup>
import { ref } from 'vue';
const name = ref('');
const email = ref('');

function handleClick(event) {
    console.log('Name:', name.value);
    console.log('Email:', email.value);
}

 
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
    <button @click="handleClick" type="submit">Next</button>
  </form>
</template> -->

<script setup>
// Connects directly to v-model="formData" in the parent
import { ref } from 'vue';
const formData = defineModel();
const props = defineProps({ initial: { type: Object, required: true, default: () => ({}) } });
const emit = defineEmits(["next", "back"]);
const name = ref(props.initial.name);
const email = ref(props.initial.email);

async function next() {
  emit("next", {
    name: name.value.trim(),
    email: email.value.trim()
    });
}
</script>

<template>
  <h3>Step 1: Personal Information</h3>
  <form @submit.prevent="$emit('next', { name, email })">
    <div>
      <label for="name">Name:</label>
      <input id="name" v-model="formData.name" type="text" required />
    </div>
    <div>
      <label for="email">Email:</label>
      <input id="email" v-model="formData.email" type="email" required />
    </div>
     <button id="next">Next</button>
  </form>
</template>
