<script setup>
import { ref, reactive, computed, nextTick } from 'vue';
//import HelloWorld from './components/HelloWorld.vue'
import Step1 from './components/Step1.vue'
import Step2 from './components/Step2.vue'
import Step3 from './components/Step3.vue'
import StepIndicator from './components/StepIndicator.vue'
import ReviewStep from './components/ReviewStep.vue'
import SuccessView from './components/SuccessView.vue'
const step = ref(1)
const steps = [Step1, Step2, Step3, ReviewStep, SuccessView];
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

const totalSteps = computed(() => steps.length)

async function focusManagement(){
  await nextTick();
  document.getElementById('step-intro')?.focus();
}

function forward(data) {
  formData.value = { ...formData.value, ...data };
    step.value += 1;
    focusManagement();
}
function back() {
  step.value -= 1;
  focusManagement();
}
function submit() {
  step.value = 5;
  focusManagement();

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
  focusManagement();
}

</script>

<template>
  <main>
    <h1>Assignment 6</h1>
    <h2>Campus club application — personal info → skills/interests → availability → review and confirm</h2>
    
    <div>
      <!--THIS IS THE CURENT STEP-->
       <!-- <component :is="currentStepComponent" v-model="formData" :initial="formData" /> -->
      
      <!--<StepIndicator  v-if="step <= 4"
        :current-step="step"
        :total-steps="4" />
        <p aria-live="polite">
        {{
          step <= 4
            ? `Step ${step} of 4`
            : ""
        }}
      </p> -->

    <StepIndicator :current-step="step" :total-steps="totalSteps" />

    <Step1 v-if="step === 1" :initial="formData" @next="forward" />
    <Step2 v-if="step === 2" :initial="formData" @next="forward" @back="back" />
    <Step3 v-if="step === 3" :initial="formData" @next="forward" @back="back" />
    <ReviewStep v-if="step === 4" :data="formData" @submit="submit" @back="back" />
    <SuccessView v-if="step === 5" :data="formData" @reset="reset" />
  </div>
</main>
  </template>

