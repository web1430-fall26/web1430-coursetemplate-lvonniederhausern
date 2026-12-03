<!-- ReviewStep.vue displays all collected data for confirmation -->
<!-- ReviewStep
Receives all collected data as props
Displays each field and its value in a readable summary (use a definition list <dl> or a structured table)
Has a "Submit" button that emits a 'submit' event to the parent -->
<script setup>
import { ref, defineProps, defineEmits } from 'vue';
const formData = defineModel();
import SuccessView from './SuccessView.vue'
const isSubmitted = ref(false)
const emit = defineEmits(['submit']);
const button = document.getElementById('final-submit');

// function handleSubmit() {
//   isSubmitted.value = true
// }


function handleSubmit() {
  isSubmitted.value = true;
  emit('submit', { ...formData });
  //console.log('Final form data submitted:', { ...formData });
}


</script>

<template>
  <h3>Review and Confirm</h3>
  <dl>
    <dt>Name:</dt>
    <dd>{{ formData.name }}</dd>

    <dt>Email:</dt>
    <dd>{{ formData.email }}</dd>

    <dt>Skills:</dt>
    <dd>{{ formData.skills }}</dd>

    <dt>Interests:</dt>
    <dd>{{ formData.interests }}</dd>

    <dt>Availability:</dt>
    <dd>{{ formData.day }} from {{ formData.startTime }} to {{ formData.endTime }}</dd>
  </dl>

  <button @click="handleSubmit" id="final-submit" type="submit">Submit</button>

  <div v-if="isSubmitted">
    <SuccessView />
  </div>

</template>
  