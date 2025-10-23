<script setup>
import { ref, onMounted } from 'vue'

const products = ref([])
const newProduct = ref('')
const favorites = ref(JSON.parse(localStorage.getItem('favorites') || '[]'))

onMounted(async () => {
  const res = await fetch('https://fakestoreapi.com/products?limit=5')
  products.value = await res.json()
})

function addProduct() {
  if (newProduct.value) {
    products.value.push({ title: newProduct.value })
    newProduct.value = ''
  }
}

function addFavorite(item) {
  favorites.value.push(item)
  localStorage.setItem('favorites', JSON.stringify(favorites.value))
  alert('Added to favorites!')
}

function removeProduct(index) {
  products.value.splice(index, 1)
}
</script>

<template>
  <div>
    <h2>ShopSmart</h2>

    <form @submit.prevent="addProduct" class="my-3">
      <input v-model="newProduct" placeholder="Add a product" class="form-control w-50 d-inline" />
      <button class="btn btn-primary ms-2">Add</button>
    </form>

    <ul>
      <li v-for="(item, index) in products" :key="index" class="my-2">
        {{ item.title }}
        <button class="btn btn-sm btn-success ms-2" @click="addFavorite(item)">Add to favorites</button>
        <button class="btn btn-sm btn-danger ms-2" @click="removeProduct(index)">Remove</button>
      </li>
    </ul>
  </div>
</template>