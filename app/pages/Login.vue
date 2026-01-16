<script setup>
// --- NAVIGATION STATE ---
const currentTab = ref('orders') // Main Sidebar: 'orders' or 'books'
const orderStatusFilter = ref('Processing') // Sub-tab: 'Processing', 'Shipped', 'All'

// --- MODAL STATE ---
const showModal = ref(false)
const selectedOrder = ref(null)

// --- MOCK DATA ---
const allOrders = ref([
  { 
    id: 'ORD-4022', customer: 'Sarah James', date: 'Jan 10', total: 7700, status: 'Processing',
    items: [
      { title: 'Integrated Science Gr 9', price: 3500, qty: 1 },
      { title: 'Integrated Science Workbook', price: 4200, qty: 1 }
    ]
  },
  { 
    id: 'ORD-3998', customer: 'Michael Brown', date: 'Dec 15', total: 12000, status: 'Shipped',
    items: [
      { title: 'Geometry Set', price: 650, qty: 1 },
      { title: 'CSEC Math Vol 2', price: 4500, qty: 1 },
      { title: 'English A Textbook', price: 6850, qty: 1 }
    ]
  },
  { 
    id: 'ORD-3995', customer: 'Lisa Chen', date: 'Dec 12', total: 4500, status: 'Delivered',
    items: [{ title: 'Social Studies for CSEC', price: 4500, qty: 1 }]
  },
])

// --- COMPUTED: FILTER ORDERS BY TAB ---
const filteredOrders = computed(() => {
  if (orderStatusFilter.value === 'All') return allOrders.value
  return allOrders.value.filter(o => o.status === orderStatusFilter.value)
})

// --- ACTIONS ---
const openOrderDetails = (order) => {
  selectedOrder.value = order
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  selectedOrder.value = null
}

const updateStatus = (id, newStatus) => {
  const order = allOrders.value.find(o => o.id === id)
  if (order) order.status = newStatus
}

useHead({ title: 'Admin Dashboard | Manchester Institute' })
</script>

<template>
  <div class="admin-layout">
    
    <aside class="sidebar">
      <div class="brand"><i class="fas fa-shield-alt"></i> Admin Panel</div>
      <nav class="nav-menu">
        <a href="#" @click.prevent="currentTab = 'orders'" :class="['nav-item', { active: currentTab === 'orders' }]">
          <i class="fas fa-shopping-bag"></i> <span>Manage Orders</span>
        </a>
        <a href="#" @click.prevent="currentTab = 'books'" :class="['nav-item', { active: currentTab === 'books' }]">
          <i class="fas fa-book"></i> <span>Book Inventory</span>
        </a>
      </nav>
      <NuxtLink to="/login" class="nav-item logout"><i class="fas fa-sign-out-alt"></i> Logout</NuxtLink>
    </aside>

    <main class="main-content">
      
      <div v-if="currentTab === 'orders'">
        <header class="content-header">
          <h1>Customer Orders</h1>
        </header>

        <div class="status-tabs">
          <button 
            v-for="tab in ['Processing', 'Shipped', 'All']" 
            :key="tab"
            @click="orderStatusFilter = tab"
            :class="['tab-btn', { active: orderStatusFilter === tab }]"
          >
            {{ tab }} Orders
            <span class="count-pill">{{ allOrders.filter(o => tab === 'All' ? true : o.status === tab).length }}</span>
          </button>
        </div>

        <div class="table-card">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total (JMD)</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="order in filteredOrders" :key="order.id">
                <td class="id-text">{{ order.id }}</td>
                <td>{{ order.customer }}</td>
                <td class="bold-text">${{ order.total.toLocaleString() }}</td>
                <td>
                  <select 
                    v-model="order.status" 
                    :class="['status-select', order.status.toLowerCase()]"
                  >
                    <option>Processing</option>
                    <option>Shipped</option>
                    <option>Delivered</option>
                    <option>Cancelled</option>
                  </select>
                </td>
                <td>
                  <button @click="openOrderDetails(order)" class="btn-view-items">
                    <i class="fas fa-eye"></i> View Items
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          
          <div v-if="filteredOrders.length === 0" class="empty-msg">
            No {{ orderStatusFilter.toLowerCase() }} orders found.
          </div>
        </div>
      </div>

      <div v-if="currentTab === 'books'">
        <header class="content-header"><h1>Book Inventory</h1></header>
        <div class="table-card" style="padding: 20px; text-align: center; color: #777;">
          Book inventory management would go here.
        </div>
      </div>
      
    </main>

    <Transition name="fade">
      <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal-card">
          <div class="modal-header">
            <h2>Order Details: {{ selectedOrder.id }}</h2>
            <button @click="closeModal" class="close-btn"><i class="fas fa-times"></i></button>
          </div>
          
          <div class="modal-body">
            <div class="customer-summary">
              <strong>Customer:</strong> {{ selectedOrder.customer }} <br>
              <strong>Date:</strong> {{ selectedOrder.date }}
            </div>

            <table class="items-table">
              <thead>
                <tr>
                  <th>Book / Item</th>
                  <th>Qty</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, index) in selectedOrder.items" :key="index">
                  <td>{{ item.title }}</td>
                  <td>{{ item.qty }}</td>
                  <td>${{ item.price.toLocaleString() }}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2" style="text-align: right; font-weight: bold;">Total:</td>
                  <td style="font-weight: bold; color: #003366;">${{ selectedOrder.total.toLocaleString() }}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <div class="modal-footer">
            <button @click="closeModal" class="btn-secondary">Close</button>
            <button v-if="selectedOrder.status === 'Processing'" @click="updateStatus(selectedOrder.id, 'Shipped'); closeModal()" class="btn-primary">
              Mark as Shipped
            </button>
          </div>
        </div>
      </div>
      
    </Transition>


  </div>
      <Footer/>

</template>

<style scoped>
/* --- LAYOUT --- */
.admin-layout {
  display: grid;
  grid-template-columns: 260px 1fr;
  min-height: 100vh;
  font-family: 'Segoe UI', sans-serif;
  background-color: #f4f6f9;
}

/* --- SIDEBAR --- */
.sidebar {
  background-color: #003366;
  color: white;
  display: flex;
  flex-direction: column;
  padding: 25px 15px;
}
.brand { font-size: 1.3rem; font-weight: 800; color: #FFD700; margin-bottom: 40px; text-align: center; }
.nav-menu { flex-grow: 1; display: flex; flex-direction: column; gap: 8px; }
.nav-item {
  display: flex; align-items: center; gap: 12px; padding: 12px 15px;
  color: #cfd8dc; text-decoration: none; border-radius: 8px; transition: 0.2s;
}
.nav-item:hover { background: rgba(255,255,255,0.1); color: white; }
.nav-item.active { background: #FFD700; color: #003366; font-weight: bold; }
.logout { color: #ff6b6b; margin-top: auto; }

/* --- MAIN CONTENT --- */
.main-content { padding: 30px; }
.content-header h1 { color: #333; font-size: 1.8rem; margin-bottom: 20px; }

/* --- TABS --- */
.status-tabs { display: flex; gap: 10px; margin-bottom: 20px; }
.tab-btn {
  background: white; border: none; padding: 10px 20px; border-radius: 30px;
  cursor: pointer; color: #666; font-weight: 600; box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  display: flex; align-items: center; gap: 8px;
}
.tab-btn.active { background: #003366; color: white; }
.count-pill {
  background: #eee; color: #333; font-size: 0.75rem; padding: 2px 6px; border-radius: 10px;
}
.tab-btn.active .count-pill { background: #FFD700; color: #003366; }

/* --- TABLE --- */
.table-card { background: white; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); overflow: hidden; }
table { width: 100%; border-collapse: collapse; }
th { background: #f8f9fa; padding: 15px; text-align: left; color: #666; font-size: 0.85rem; border-bottom: 2px solid #eee; }
td { padding: 15px; border-bottom: 1px solid #eee; vertical-align: middle; }
.id-text { font-family: monospace; font-weight: bold; color: #003366; }
.empty-msg { padding: 30px; text-align: center; color: #999; }

/* Status Colors */
.status-select { padding: 6px 10px; border-radius: 20px; border: 1px solid transparent; cursor: pointer; font-size: 0.85rem; font-weight: 600; }
.status-select.processing { background: #fff3cd; color: #856404; }
.status-select.shipped { background: #cce5ff; color: #004085; }
.status-select.delivered { background: #d4edda; color: #155724; }
.status-select.cancelled { background: #f8d7da; color: #721c24; }

.btn-view-items {
  background: white; border: 1px solid #003366; color: #003366;
  padding: 5px 12px; border-radius: 6px; cursor: pointer; transition: 0.2s; font-size: 0.85rem;
}
.btn-view-items:hover { background: #003366; color: white; }

/* --- MODAL --- */
.modal-overlay {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;
}
.modal-card {
  background: white; width: 500px; border-radius: 12px; overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
}
.modal-header {
  background: #f8f9fa; padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #eee;
}
.modal-header h2 { font-size: 1.1rem; color: #003366; margin: 0; }
.close-btn { background: none; border: none; font-size: 1.2rem; cursor: pointer; color: #666; }

.modal-body { padding: 20px; }
.customer-summary { margin-bottom: 15px; font-size: 0.9rem; color: #555; background: #f0f4f8; padding: 10px; border-radius: 6px; }

.items-table { width: 100%; font-size: 0.9rem; }
.items-table th { padding: 8px; border-bottom: 2px solid #eee; }
.items-table td { padding: 8px; border-bottom: 1px solid #eee; }

.modal-footer { padding: 15px 20px; background: #f8f9fa; display: flex; justify-content: flex-end; gap: 10px; }
.btn-secondary { background: #ddd; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
.btn-primary { background: #003366; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }

/* Transition Animation */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>