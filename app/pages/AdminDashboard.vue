<script setup>
definePageMeta({
  layout: 'admin' // Assuming you might have a different sidebar layout for admin
})

// Mock Data (Replace with API call to fetch all users' orders)
const allOrders = ref([
  {
    id: 'ORD-4022',
    customer: 'Sarah James',
    email: 'sarah.j@gmail.com',
    date: 'Jan 10, 2026',
    total: 7700,
    status: 'Processing',
    paymentMethod: 'Wire Transfer'
  },
  {
    id: 'ORD-3998',
    customer: 'Michael Brown',
    email: 'm.brown88@yahoo.com',
    date: 'Dec 15, 2025',
    total: 12000,
    status: 'Shipped',
    paymentMethod: 'Cash on Delivery'
  },
  {
    id: 'ORD-3995',
    customer: 'Lisa Chen',
    email: 'lchen@hotmail.com',
    date: 'Dec 12, 2025',
    total: 4500,
    status: 'Delivered',
    paymentMethod: 'Wire Transfer'
  }
])

const filterStatus = ref('All')
const searchQuery = ref('')

// Computed property to filter the list based on search + status
const filteredOrders = computed(() => {
  return allOrders.value.filter(order => {
    const matchesStatus = filterStatus.value === 'All' || order.status === filterStatus.value
    const matchesSearch = 
      order.customer.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
      order.id.toLowerCase().includes(searchQuery.value.toLowerCase())
    
    return matchesStatus && matchesSearch
  })
})

// Function to update status (simulates API call)
const updateStatus = (orderId, newStatus) => {
  const order = allOrders.value.find(o => o.id === orderId)
  if (order) {
    order.status = newStatus
    // In real app: await fetch(`/api/orders/${orderId}`, { method: 'PATCH', body: { status: newStatus } })
    alert(`Order #${orderId} updated to ${newStatus}`)
  }
}

// Status options for the dropdown
const statusOptions = ['Processing', 'Shipped', 'Delivered', 'Cancelled']

useHead({ title: 'Admin Orders | Manchester Institute Bookstore' })
</script>

<template>
  <div class="admin-dashboard">
    
    <div class="stats-bar">
      <div class="stat-card">
        <h3>Pending Orders</h3>
        <span class="stat-number">{{ allOrders.filter(o => o.status === 'Processing').length }}</span>
      </div>
      <div class="stat-card">
        <h3>Total Revenue</h3>
        <span class="stat-number">${{ allOrders.reduce((sum, o) => sum + o.total, 0).toLocaleString() }}</span>
      </div>
      <div class="stat-card">
        <h3>Total Customers</h3>
        <span class="stat-number">{{ new Set(allOrders.map(o => o.email)).size }}</span>
      </div>
    </div>

    <div class="controls-area">
      <div class="search-box">
        <i class="fas fa-search"></i>
        <input v-model="searchQuery" type="text" placeholder="Search customer or Order ID...">
      </div>
      
      <div class="filter-box">
        <span>Filter Status:</span>
        <select v-model="filterStatus">
          <option>All</option>
          <option>Processing</option>
          <option>Shipped</option>
          <option>Delivered</option>
          <option>Cancelled</option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Date</th>
            <th>Total (JMD)</th>
            <th>Payment</th>
            <th>Current Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filteredOrders" :key="order.id">
            <td class="id-col">{{ order.id }}</td>
            <td>
              <div class="customer-info">
                <span class="name">{{ order.customer }}</span>
                <span class="email">{{ order.email }}</span>
              </div>
            </td>
            <td>{{ order.date }}</td>
            <td class="font-bold">${{ order.total.toLocaleString() }}</td>
            <td>
              <span class="badge payment" :class="order.paymentMethod === 'Wire Transfer' ? 'wire' : 'cod'">
                {{ order.paymentMethod }}
              </span>
            </td>
            <td>
              <div class="status-select-wrapper">
                <select 
                  :value="order.status" 
                  @change="updateStatus(order.id, $event.target.value)"
                  :class="order.status.toLowerCase()"
                >
                  <option v-for="opt in statusOptions" :key="opt" :value="opt">
                    {{ opt }}
                  </option>
                </select>
              </div>
            </td>
            <td>
              <button class="btn-view">View Items</button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="filteredOrders.length === 0" class="no-results">
        No orders found matching your filters.
      </div>
    </div>

  </div>
</template>

<style scoped>
.admin-dashboard {
  --primary-blue: #003366;
  --bg-light: #f4f6f9;
  --white: #ffffff;
  --border: #e1e4e8;
  
  font-family: 'Segoe UI', sans-serif;
  background-color: var(--bg-light);
  min-height: 100vh;
  padding: 30px;
}

/* --- STATS BAR --- */
.stats-bar {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: var(--white);
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
  border-left: 4px solid var(--primary-blue);
}

.stat-card h3 { font-size: 0.9rem; color: #666; margin-bottom: 5px; }
.stat-number { font-size: 1.8rem; font-weight: 800; color: #333; }

/* --- CONTROLS --- */
.controls-area {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  background: var(--white);
  padding: 15px;
  border-radius: 8px;
  align-items: center;
}

.search-box {
  position: relative;
  width: 300px;
}
.search-box i { position: absolute; left: 10px; top: 10px; color: #aaa; }
.search-box input {
  width: 100%;
  padding: 8px 10px 8px 35px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.filter-box select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-left: 10px;
}

/* --- TABLE STYLES --- */
.table-container {
  background: var(--white);
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  overflow: hidden;
}

table { width: 100%; border-collapse: collapse; }

th {
  background: #f8f9fa;
  text-align: left;
  padding: 15px;
  font-size: 0.85rem;
  color: #555;
  text-transform: uppercase;
  border-bottom: 2px solid #eee;
}

td {
  padding: 15px;
  border-bottom: 1px solid #eee;
  vertical-align: middle;
  font-size: 0.95rem;
}

.id-col { font-weight: 700; color: var(--primary-blue); }

.customer-info { display: flex; flex-direction: column; }
.customer-info .name { font-weight: 600; color: #333; }
.customer-info .email { font-size: 0.8rem; color: #888; }

.font-bold { font-weight: 700; }

/* Status Badges / Selects */
select.processing { color: #d68100; font-weight: bold; border-color: #ffeeba; background: #fff3cd; }
select.shipped { color: #0056b3; font-weight: bold; border-color: #b8daff; background: #cce5ff; }
select.delivered { color: #155724; font-weight: bold; border-color: #c3e6cb; background: #d4edda; }
select.cancelled { color: #721c24; font-weight: bold; border-color: #f5c6cb; background: #f8d7da; }

.status-select-wrapper select {
  padding: 6px 10px;
  border-radius: 20px;
  border-width: 1px;
  border-style: solid;
  cursor: pointer;
  width: 140px;
}

.badge.payment {
  font-size: 0.75rem;
  padding: 3px 8px;
  border-radius: 4px;
  background: #eee;
}
.badge.wire { background: #e2e6ea; color: #333; }
.badge.cod { background: #d1ecf1; color: #0c5460; }

.btn-view {
  background: none;
  border: 1px solid #ddd;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
}
.btn-view:hover { background: #f8f9fa; color: var(--primary-blue); border-color: var(--primary-blue); }

.no-results { padding: 40px; text-align: center; color: #999; }
</style>