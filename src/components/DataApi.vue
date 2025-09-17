<template>
  <div class="d-flex justify content-center align-items-center vh-100">
    <h1 class="text text-primary text-center">User Lists</h1>
    <div v-if="loading">Fetching users....</div>
    <div v-if="error">{{ error }}</div>
    <ul v-else>
      <li v-for="user in users" :key="user.id">
        {{ user.id }}
      </li>
    </ul>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
//storage for users
const users = ref([])
//Loading true while fetching data
const loading = ref(true)
//error handler
const error = ref()

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) {
      throw new Error('Failed to fetch users.')
    }
    users.value = await response.json()
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>
