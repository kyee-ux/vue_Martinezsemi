<script>
export default {
  data() {
    return {
      highlight: true
    }
  }
}
</script>

<template>
  <div>
    <h2 :class="{ 'text-primary': highlight }">About ShopSmart</h2>
    <p>ShopSmart is a project that helps track favorite products.</p>
  </div>
</template>