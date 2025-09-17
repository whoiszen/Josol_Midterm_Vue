<!-- components/PostSearch.vue -->
<template>
  <div class="container mt-4">
    <form @submit.prevent="fetchPost">
      <input v-model="postId" class="form-control" placeholder="Enter PokemonId" />
      <button class="btn btn-primary mt-2">Get Post</button>
    </form>

    <div v-if="error" class="alert alert-danger mt-3">{{ error }}</div>
    <div v-if="post" class="mt-3">
      <h5>{{ post.title }}</h5>
      <p>{{ post.body }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const pokeId = ref('')
const post = ref(null)
const error = ref('')

async function fetchPost() {
  error.value = ''
  post.value = null

  const id = parseInt(pokeId.value)
  if (!id || id < 1 || id > 100) {
    error.value = 'Please enter a valid Poke ID between 1 and 100.'
    return
  }

  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if (!res.ok) throw new Error('Post not found')
    post.value = await res.json()
  } catch (err) {
    console.error('Error fetching post.', err)
  }
}
</script>
