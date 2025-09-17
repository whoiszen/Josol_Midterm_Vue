<template>
  <div class="container-fluid" id="App">
    <nav class="navbar navbar-expand-1g navbar-light bg-light shadow-1g fixed-top">
      <a class="navbar-brand fw-bold text-warning mt-7" href="#"> Midterm</a>

      <router-link to="/home">Home</router-link>
      <router-link to="/about">About</router-link>
    </nav>
    <h1>Test</h1>
    <router-view />
  </div>
  <RegistrationForm />
</template>
<script setup>
import RegistrationForm from './components/RegistrationForm.vue'
</script>
