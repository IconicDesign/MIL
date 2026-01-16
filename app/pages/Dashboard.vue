<script setup>
// --- STATE MANAGEMENT ---
// In a real app, fetch this from your API or Pinia Store
const orders = ref([
  {
    id: 'ORD-4022',
    date: 'Jan 10, 2026',
    status: 'Processing', // Options: Processing, Shipped, Delivered, Cancelled
    total: 7700,
    items: [
      { id: 101, title: 'PEP Practice Papers', price: 3500, img: 'fas fa-book-open' },
      { id: 102, title: 'Integrated Science for CSSC', price: 4200, img: 'fas fa-flask' }
    ]
  },
  {
    id: 'ORD-3998',
    date: 'Dec 15, 2025',
    status: 'Shipped',
    total: 12000,
    items: [
      { id: 201, title: 'Geometry Set (Helix)', price: 650, img: 'fas fa-ruler-combined' },
      { id: 202, title: 'CSEC Math Vol 2', price: 4500, img: 'fas fa-calculator' },
      { id: 203, title: 'English A Textbook', price: 6850, img: 'fas fa-book' }
    ]
  }
])

// --- ACTIONS ---

// 1. Delete Single Item
const deleteItem = (orderId, itemId) => {
  const order = orders.value.find(o => o.id === orderId)
  if (!order) return

  // Logic: If it's the last item, confirm full order cancellation
  if (order.items.length === 1) {
    if (confirm('Removing the last item will cancel this order. Continue?')) {
      deleteOrder(orderId)
    }
    return
  }

  // Otherwise, just remove the item and recalculate total
  if (confirm('Are you sure you want to remove this item?')) {
    const itemToRemove = order.items.find(i => i.id === itemId)
    order.items = order.items.filter(i => i.id !== itemId)
    order.total -= itemToRemove.price // Recalculate total instantly
  }
}

// 2. Delete Entire Order
const deleteOrder = (orderId) => {
  if (confirm(`Are you sure you want to cancel Order #${orderId}? This cannot be undone.`)) {
    // Filter out the order completely
    orders.value = orders.value.filter(o => o.id !== orderId)
  }
}

// Helper to determine active step for the progress bar
const getStatusStep = (status) => {
  if (status === 'Processing') return 1
  if (status === 'Shipped') return 2
  if (status === 'Delivered') return 3
  return 0
}

useHead({
  title: 'My Orders | Manchester Institute Bookstore',
  link: [{ rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' }]
})
</script>

<template>
  <div class="orders-page">
    <div class="container">
      
      <div class="page-header">
        <h1>Order History</h1>
        <p>Track your delivery status or manage pending orders.</p>
      </div>

      <div v-if="orders.length === 0" class="empty-state">
        <i class="fas fa-box-open"></i>
        <h3>No orders found</h3>
        <NuxtLink to="/" class="btn-shop">Start Shopping</NuxtLink>
      </div>

      <div v-else class="orders-list">
        <div v-for="order in orders" :key="order.id" class="order-card">
          
          <div class="order-header">
            <div class="header-left">
              <span class="order-id">#{{ order.id }}</span>
              <span class="order-date">{{ order.date }}</span>
            </div>
            <div class="header-right">
              <span class="order-total">${{ order.total.toLocaleString() }} JMD</span>
              
              <button 
                v-if="order.status === 'Processing'" 
                @click="deleteOrder(order.id)" 
                class="btn-delete-order"
                title="Cancel entire order"
              >
                <i class="fas fa-trash-alt"></i> Cancel Order
              </button>
            </div>
          </div>

          <div class="status-tracker" :class="{ 'cancelled': order.status === 'Cancelled' }">
            <div class="track-line"></div>
            
            <div class="step" :class="{ active: getStatusStep(order.status) >= 1 }">
              <div class="circle"><i class="fas fa-clipboard-check"></i></div>
              <span>Processing</span>
            </div>
            <div class="step" :class="{ active: getStatusStep(order.status) >= 2 }">
              <div class="circle"><i class="fas fa-shipping-fast"></i></div>
              <span>Shipped</span>
            </div>
            <div class="step" :class="{ active: getStatusStep(order.status) >= 3 }">
              <div class="circle"><i class="fas fa-home"></i></div>
              <span>Delivered</span>
            </div>
          </div>

          <div class="order-items">
            <div v-for="item in order.items" :key="item.id" class="item-row">
              <div class="item-info">
                <div class="item-icon"><i :class="item.img"></i></div>
                <span>{{ item.title }}</span>
              </div>
              
              <div class="item-actions">
                <span class="item-price">${{ item.price.toLocaleString() }}</span>
                
                <button 
                  v-if="order.status === 'Processing'" 
                  @click="deleteItem(order.id, item.id)"
                  class="btn-remove-item"
                >
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
.orders-page {
  --primary-blue: #003366;
  --accent-gold: #FFD700;
  --light-bg: #f4f6f8;
  --white: #ffffff;
  --danger: #dc3545;
  --success: #28a745;
  
  background-color: var(--light-bg);
  min-height: 100vh;
  padding: 40px 20px;
  font-family: 'Segoe UI', sans-serif;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

.page-header { margin-bottom: 2rem; }
.page-header h1 { color: var(--primary-blue); font-weight: 800; }
.page-header p { color: #666; }

/* --- ORDER CARD --- */
.order-card {
  background: var(--white);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  margin-bottom: 30px;
  overflow: hidden;
  border: 1px solid #eee;
}

/* Header */
.order-header {
  background: #f8f9fa;
  padding: 15px 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #eee;
}

.order-id { font-weight: 800; color: var(--primary-blue); font-size: 1.1rem; margin-right: 10px; }
.order-date { color: #888; font-size: 0.9rem; }
.order-total { font-weight: 700; font-size: 1.1rem; color: #333; margin-right: 20px; }

.btn-delete-order {
  background: white;
  border: 1px solid var(--danger);
  color: var(--danger);
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.8rem;
  cursor: pointer;
  transition: 0.2s;
}
.btn-delete-order:hover { background: var(--danger); color: white; }

/* --- STATUS TRACKER --- */
.status-tracker {
  padding: 30px 20px;
  display: flex;
  justify-content: space-between;
  position: relative;
  max-width: 500px;
  margin: 0 auto;
}

.track-line {
  position: absolute;
  top: 45px;
  left: 40px;
  right: 40px;
  height: 3px;
  background: #e9ecef;
  z-index: 1;
}

.step {
  position: relative;
  z-index: 2;
  text-align: center;
  width: 80px;
  opacity: 0.5; /* Default inactive state */
}

.step.active { opacity: 1; }

.circle {
  width: 35px;
  height: 35px;
  background: #e9ecef;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
  color: #888;
  font-size: 0.9rem;
  transition: 0.3s;
}

.step.active .circle {
  background: var(--success);
  color: white;
  box-shadow: 0 0 0 4px rgba(40, 167, 69, 0.2);
}

.step span {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
}

/* --- ITEMS LIST --- */
.order-items {
  padding: 0 25px 20px;
}

.item-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}
.item-row:last-child { border-bottom: none; }

.item-info { display: flex; align-items: center; gap: 15px; }
.item-icon {
  width: 40px;
  height: 40px;
  background: #e6f0ff;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-blue);
}

.item-actions { display: flex; align-items: center; gap: 15px; }
.item-price { font-weight: 600; font-size: 0.95rem; }

.btn-remove-item {
  background: none;
  border: none;
  color: #ccc;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.2s;
  padding: 5px;
}
.btn-remove-item:hover { color: var(--danger); }

/* --- EMPTY STATE --- */
.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 12px;
}
.empty-state i { font-size: 3rem; color: #ddd; margin-bottom: 15px; }
.btn-shop {
  display: inline-block;
  margin-top: 15px;
  background: var(--primary-blue);
  color: white;
  padding: 10px 25px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
}

/* Mobile Responsive */
@media (max-width: 600px) {
  .order-header { flex-direction: column; gap: 10px; align-items: flex-start; }
  .header-right { width: 100%; display: flex; justify-content: space-between; align-items: center; }
  .status-tracker { padding: 20px 0; }
  .step span { display: none; } /* Hide text on very small screens */
}
</style>