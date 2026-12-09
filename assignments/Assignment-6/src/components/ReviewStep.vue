<!-- ReviewStep.vue displays all collected data for confirmation -->
<!-- ReviewStep
Receives all collected data as props
Displays each field and its value in a readable summary (use a definition list <dl> or a structured table)
Has a "Submit" button that emits a 'submit' event to the parent -->
<script setup>
import { ref, defineProps, defineEmits } from 'vue';
const formData = defineModel();
defineProps({ data: { type: Object, required: true } });
const emit = defineEmits(["submit","back"]);

</script>

<template>
  <h3 id="step-intro">Review and Confirm</h3>
  <dl>
    <dt>Name:</dt>
    <dd>{{ data.name }}</dd>

    <dt>Email:</dt>
    <dd>{{ data.email }}</dd>

    <dt>Skills:</dt>
    <dd>{{ data.skills }}</dd>

    <dt>Interests:</dt>
    <dd>{{ data.interests }}</dd>

    <dt>Availability:</dt>
    <dd>{{ data.day }} from {{ data.startTime }} to {{ data.endTime }}</dd>
  </dl>
   <button @click="emit('back')">Back</button>
  <button @click="emit('submit')">Submit</button>
  

</template>
  