<template>
  <div></div>
</template>

<script setup>
import { ref } from 'vue'
const name = ref('')
const contact = ref('')
const email = ref('')
const address = ref('')
const error = reactive({
  name: '',
  contact: '',
  email: '',
})

function submitForm() {
  error.name = name.value ? '' : 'Required field'
  error.contact = contact.value ? '' : 'required field'
  error.email = email.value.includes('@') ? '' : 'Email is Invalid'

  if (!error.name && !error.contact && !error.email) {
    alert('Form Submitted')
  }
}
</script>
