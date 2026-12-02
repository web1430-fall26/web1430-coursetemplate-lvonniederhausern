<!-- StepIndicator.vue shows current step (e.g., "Step 2 of 4") -->
<!-- StepIndicator
Receives currentStep and totalSteps as props
Renders a visible step indicator ("Step 2 of 4" or a progress bar)
Has aria-label="Form progress" and communicates current step to screen readers -->
<script setup>
import { defineProps } from 'vue';
</script>

<template>
  <div class="step-indicator" aria-label="Form progress">
    Step {{ currentStep }} of {{ totalSteps }}
  </div>
</template>
