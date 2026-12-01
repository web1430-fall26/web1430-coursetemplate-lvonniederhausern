<!-- Step2.vue second input step -->
<!-- Each input step (Step1, Step2, Step3)
Has its own local form state managed with v-model bound to ref() values
Validates its own fields before emitting
Emits a 'next' event with its data when the user advances (do not mutate props)
Emits a 'back' event when the user goes back (no data needed)
Shows inline validation errors for required fields -->
<!-- Step 2 (selection step): At least one item must be selected (radio, checkbox group, or dropdown) -->