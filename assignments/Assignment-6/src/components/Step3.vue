<!-- Step3.vue third input step -->
<!-- Each input step (Step1, Step2, Step3)
Has its own local form state managed with v-model bound to ref() values
Validates its own fields before emitting
Emits a 'next' event with its data when the user advances (do not mutate props)
Emits a 'back' event when the user goes back (no data needed)
Shows inline validation errors for required fields -->
<!-- Step 3 (preference/scheduling step): At minimum one required field validated -->
 <script setup>
import { ref } from 'vue'; 
const formData = defineModel()
const props = defineProps({ initial: { type: Object, required: true } });
const emit = defineEmits(["next", "back"]);
const day = ref(props.initial.day);
const startTime = ref(props.initial.startTime);
const endTime = ref(props.initial.endTime);

async function next() {
  emit("next", { 
    day: day.value, 
    startTime: startTime.value, 
    endTime: endTime.value 
  });
}

</script>

<template>
  <h3 id="step-intro">Step 3: Availability</h3>
  <form @submit.prevent="$emit('next', { day, startTime, endTime })">
    <!-- <div>
      <label for="availability">Availability:</label>
      <input id="availability" v-model="availability" required />
    </div> -->
    <!-- Day of the Week Selection -->
  <div>
    <label for="day">Day of the Week:</label>
    <select id="day" name="day" v-model="day" required>
      <option value="" disabled selected>Select a day</option>
      <option value="monday">Monday</option>
      <option value="tuesday">Tuesday</option>
      <option value="wednesday">Wednesday</option>
      <option value="thursday">Thursday</option>
      <option value="friday">Friday</option>
      <option value="saturday">Saturday</option>
      <option value="sunday">Sunday</option>
    </select>
  </div>
  <br>
  <!-- start-time Selection -->
  <div>
    <label for="start-time">Select a start time: </label>
    <input type="time" id="start-time" name="start-time" v-model="startTime" required>
  </div>
  <!-- start-time Selection -->
  <div>
    <label for="end-time">Select a end time: </label>
    <input type="time" id="end-time" name="end-time" v-model="endTime" required>
  </div>

  <br>

    <button >Next</button>
  </form>
  <form action="/submit-schedule" method="POST">
  
</form>
</template>