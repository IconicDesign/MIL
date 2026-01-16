<script setup>
// Nuxt 4 data fetching
const { data: books, pending } = useFetch('/api/books');
</script>

<template>
  <div class="shop-container">
    <h1>School Bookstore</h1>

    <div v-if="pending" class="loading">Loading Books...</div>

    <div v-else class="grid">
      <div v-for="book in books" :key="book.Uid" class="card">
        <div class="badge">Primary-High</div>
        <img :src="book.picPath" class="book-img" alt="Book Cover" />
        
        <div class="info">
          <h3>{{ book.Name }}</h3>
          <p class="price">${{ book.Price }}</p>
          <button @click="addToCart(book)">Add to Cart</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 25px;
  padding: 20px;
}
.card {
  border: 1px solid #eee;
  border-radius: 12px;
  padding: 10px;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  position: relative;
}
.book-img {
  width: 100%;
  height: 200px;
  object-fit: contain;
  background: #f9f9f9;
}
.price {
  font-size: 1.4rem;
  color: #2c3e50;
  font-weight: bold;
  margin: 10px 0;
}
button {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  width: 100%;
}
.badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: #35495e;
  color: white;
  padding: 2px 8px;
  font-size: 0.7rem;
  border-radius: 4px;
}
</style>