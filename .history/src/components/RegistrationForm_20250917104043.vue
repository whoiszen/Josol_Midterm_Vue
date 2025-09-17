<template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <h1 class="card shadow-2g p-4" style="width: 28rem">Student Registration Form</h1>
    <form @submit.prevent="submitForm" class="p-4" novalidate>
      <div class="mb-4"></div>
    </form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
const name = ref('')
const contact = ref('')
const email = ref('')
const gender = ref('')
const error = reactive({
  name: '',
  contact: '',
  email: '',
  gender: '',
  agree: false,
})
const submitted = ref(false)

function submitForm() {
  error.name = name.value ? '' : 'Required field'
  error.contact = contact.value ? '' : 'required field'
  error.email = email.value.includes('@') ? '' : 'Email is Invalid'

  if (!error.name && !error.contact && !error.email) {
    alert('Form Submitted')
  }
  submitted.value = true
}
</script>
