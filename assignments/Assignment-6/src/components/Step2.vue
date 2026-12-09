<!-- Step2.vue second input step -->
<!-- Each input step (Step1, Step2, Step3)
Has its own local form state managed with v-model bound to ref() values
Validates its own fields before emitting
Emits a 'next' event with its data when the user advances (do not mutate props)
Emits a 'back' event when the user goes back (no data needed)
Shows inline validation errors for required fields -->
<!-- Step 2 (selection step): At least one item must be selected (radio, checkbox group, or dropdown) -->
<script setup>
import { ref } from 'vue'; 
const formData = defineModel();
const props = defineProps({ initial: { type: Object, required: true } });
const emit = defineEmits(["next", "back"]);
const skills = ref(props.initial.skills);
const interests = ref(props.initial.interests);

async function next() {
  emit("next", {
    skills: skills.value.trim(),
    interests: interests.value.trim()
  });
}

</script>

<template>
  <h3 id="step-intro">Step 2: Skills and Interests</h3>
  <form @submit.prevent="$emit('next', { skills, interests })">
    <div>
      <label for="skills">Skills:</label>
      <input id="skills" v-model="skills" required />
    </div>
    <div>
      <label for="interests">Interests:</label>
      <input id="interests" v-model="interests" required />
    </div>
    <button id="next" >Next</button>
  </form>
</template>