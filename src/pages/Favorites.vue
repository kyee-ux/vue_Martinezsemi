<script>
export default {
  data() {
    return {
      favorites: JSON.parse(localStorage.getItem('favorites') || '[]')
    }
  },
  methods: {
    removeItem(index) {
      this.favorites.splice(index, 1)
      localStorage.setItem('favorites', JSON.stringify(this.favorites))
    }
  }
}
</script>

<template>
  <div>
    <h2>My Favorites</h2>
    <ul>
      <li v-for="(item, index) in favorites" :key="index">
        {{ item.title }}
        <button class="btn btn-sm btn-danger ms-2" @click="removeItem(index)">Remove</button>
      </li>
    </ul>
  </div>
</template>