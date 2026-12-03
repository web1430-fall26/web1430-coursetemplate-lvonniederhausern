<script setup>
import { ref, reactive, computed } from 'vue';
//import HelloWorld from './components/HelloWorld.vue'
import Step1 from './components/Step1.vue'
import Step2 from './components/Step2.vue'
import Step3 from './components/Step3.vue'
import StepIndicator from './components/StepIndicator.vue'
import ReviewStep from './components/ReviewStep.vue'
//import SuccessView from './components/SuccessView.vue'
const step = ref(1)
const steps = [Step1, Step2, Step3, ReviewStep]

// Shared state across all steps
const formData = ref({
  // Step 1 fields
  name: "",
  email: "",
  // Step 2 fields
  skills: "",
  interests: "",
  // Step 3 fields
  day: "",
  startTime: "",
  endTime: ""
})

const currentStepComponent = computed(() => steps[step.value - 1])

function forward(data) {
  formData.value = { ...formData.value, ...data };
  // step.value++;
  if (step.value < steps.length) {
    step.value++
  } else {
     // Final step reached: submit or process saved data
    console.log('Saved form data:', { ...formData })
  }
}

function reset() {
  formData.value = {
    // Step 1 fields
    name: "",
    email: "",
    // Step 2 fields
    skills: "",
    interests: "",
    // Step 3 fields
    day: "",
    startTime: "",
    endTime: ""
  };
  step.value = 1;
}

</script>

<template>
  <h1>Assignment 6</h1>
  <h2>Campus club application — personal info → skills/interests → availability → review and confirm</h2>
  <!-- <Step1 />
  <Step2 />
  <Step3 /> -->
  <div>
    <!--THIS IS THE CURENT STEP-->
     <component :is="currentStepComponent" v-model="formData" :initial="formData" />
    
     <StepIndicator :current-step="step" :total-steps="steps.length" />
  <button v-if="step > 1" @click="step--">Back</button>
  <button @click="forward">
    {{ step < steps.length ? 'Next' : 'Submit' }}
  </button>
  </div>
  <!-- <ReviewStep /> -->
  </template>

