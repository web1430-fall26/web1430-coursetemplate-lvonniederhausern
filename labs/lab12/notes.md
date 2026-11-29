Process reflection (in labs/lab12/notes.md)
Answer in 4–6 sentences:

What is v-model. number? number, and why did you need it for the score inputs?

v-model. number is a Vue.js modifier that converts user input to a number automatically instead of a string. It's needed because it prevents string concatenation and ensures that the math is accurate and that the numbers can be organized properly.

How does the summary panel stay synchronized with the filtered data without any additional event listeners?

It stays synchronized through shared reactive state or derived states. It makes it so the UI automatically re-renders when the data changes.

What happens to the summary if all students are filtered out — how did you handle that edge case?

If all students are filtered out, the summary values are labeled as N/A or not available. Then it displays the message "No students match the current filters." and a button pops up to clear the filters. To handle the edge case, I used a v-if statement: v-if="students. length === 0".

Why does GradeTable emit clear-filters instead of just resetting the filter refs itself?

It does this because it follows a one-way data flow architecture. This means that child components shouldn't change props from a parent. Emitting clear-filters lets the owner reset its own state.