<template>
  <div class="d-flex justify-content-center align-items-center vh-100">
    <h1 class="card shadow-2g p-4" style="width: 28rem">Student Registration Form</h1>
    <form @submit.prevent="submitForm" class="p-4" novalidate>
      <div class="mb-4">
        <label for="name" class="form-control">Full Name: </label>
        <input
          type="text"
          id="name"
          class="form-control"
          v-model="error.name"
          placeholder="Please Enter your Name"
          required
        />
      </div>
      <div class="mb-4">
        <label for="contact" class="form-label">Contact Number: </label>
        <input
          type="number"
          id="contact"
          class="form-control"
          v-model="error.email"
          placeholder="Please enter your contact number"
          required
        />
      </div>
      <div class="mb-4">
        <label for="email" class="form-label">Email Address: </label>
        <input
          type="text"
          id="email"
          class="form-control"
          v-model="error.email"
          placeholder="Please enter your email address."
          required
        />
      </div>
      <div class="mb-4">
        <label class="form-label">Gender</label>
        <select v-model="error.gender" class="form-select" required>
          <option disabled value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>
      </div>
      <div class="form-check mb-4">
        <input class="form-check-input" type="checkbox" id="terms" v-model="error.agree" />
        <label class="form-check-label" for="terms">I agree to the terms.</label>
      </div>
      <button type="submit" class="btn btn-primary w-100">Register</button>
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
  error.gender = gender.value ? '' : 'Required field'

  if (!error.name && !error.contact && !error.email && !error.gender) {
    alert('Form Submitted')
  }
  submitted.value = true
}
</script>
