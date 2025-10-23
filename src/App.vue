<template>
  <div>
    <nav class="navbar navbar-light bg-light p-3">
      <router-link to="/" class="mx-2">Home</router-link>
      <router-link to="/favorites" class="mx-2">Favorites</router-link>
      <router-link to="/about" class="mx-2">About</router-link>
    </nav>

    <div class="container mt-4">
      <router-view></router-view>
    </div>
  </div>
</template>