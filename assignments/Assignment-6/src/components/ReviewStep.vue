<!-- ReviewStep.vue displays all collected data for confirmation -->
<!-- ReviewStep
Receives all collected data as props
Displays each field and its value in a readable summary (use a definition list <dl> or a structured table)
Has a "Submit" button that emits a 'submit' event to the parent -->
<script setup>
import { defineProps, defineEmits } from 'vue';
</script>

<template>
  <h3>Review and Confirm</h3>
  <dl>
    <dt>Name:</dt>
    <dd>{{ name }}</dd>

    <dt>Email:</dt>
    <dd>{{ email }}</dd>

    <dt>Skills:</dt>
    <dd>{{ skills }}</dd>

    <dt>Interests:</dt>
    <dd>{{ interests }}</dd>

    <dt>Availability:</dt>
    <dd>{{ day }} from {{ startTime }} to {{ endTime }}</dd>
  </dl>

  <button @click="$emit('submit')">Submit</button>
  