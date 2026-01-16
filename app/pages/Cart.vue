<script setup>
// In a real app, you would get this from a Pinia store or useCookie


const cartItems = ref([
  {
    id: 1,
    title: 'A Complete Course in Mathematics Vol. 2',
    author: 'Raymond Toolsie',
    price: 4500,
    quantity: 1,
    image: 'fas fa-calculator',
    level: 'Grade 9'
  },
  {
    id: 2,
    title: 'English for All - Book 3',
    author: 'Narinesingh',
    price: 3200,
    quantity: 1,
    image: 'fas fa-pen-nib',
    level: 'Grade 9'
  }
])

const shipping = 500 // Flat rate delivery fee
const subtotal = computed(() => cartItems.value.reduce((acc, item) => acc + (item.price * item.quantity), 0))


const { checkCart,total, cart, removeFromCart, _changeQty,  _checkedBook, clearCart, addToCart } = useCart()
const {  loginStatus } = db()
const login = useState('login',()=>null)
const methodVal = useState('method',()=>'cod')

onMounted(() => {
 login.value = loginStatus()

    checkCart()
    console.log("Login " + login.value)
    
})
watch(cart, (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart))
}, { deep: true })

 const paymentMethod = (meth)=>{
    methodVal.value=meth
 }
 const copyBranch = ()=>{
   navigator.clipboard.writeText('Mandeville')
 }
 const copyBank = ()=>{
   navigator.clipboard.writeText('Sagicor')
 }
 const copyName = ()=>{
   navigator.clipboard.writeText('Manchester Institute Bookstore')
 }
 const copyNumber = ()=>{
   navigator.clipboard.writeText('12345678')
 }
useHead({
  title: 'Your Shopping Cart | Manchester Institute Bookstore',
  link: [{ rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' }]
})
</script>

<template>
  <div class="cart-wrapper">
    <div class="breadcrumb-nav">
      <NuxtLink to="/">Home</NuxtLink> <i class="fas fa-chevron-right"></i> <span>Shopping Cart</span>
    </div>

    <h1 class="page-title">My Shopping Cart ({{ cart.length }})</h1>

    <div class="cart-container">
      <div class="cart-main">
        <div v-if="cartItems.length > 0" class="items-list">
          <div v-for="(items, index) in cart" :key="index" class="cart-item">
          <input :checked="items.checked" v-on:change="_checkedBook(items.checked,index)" type="checkbox" class="mx-0" name="" id="">
          <div class="item-img overflow-hidden ">
              <img class="img-s1" :src ='items.ImgPath' ></img>
            </div>
             
            <div class="item-details ms-3">
              <h3>{{ items.Name }}</h3>
              <button @click="removeFromCart(items.Uid)" class="btn-remove">
                <i class="fas fa-trash-alt"></i> Remove
              </button>
            </div>

            <div class="item-quantity ms-auto">
              <button @click="_changeQty(items.Uid, -1)">-</button>
              <span>{{ items.quantity }}</span>
              <button @click="_changeQty(items.Uid, 1)">+</button>
            </div>

            <div class="item-price">
              ${{ (items.price * items.quantity).toLocaleString() }}
            </div>
          </div>
        </div>

        <div v-else class="empty-cart">
          <i class="fas fa-shopping-basket"></i>
          <p>Your cart is empty.</p>
          <NuxtLink to="/" class="btn-primary">Continue Shopping</NuxtLink>
        </div>

       
      </div>

      <aside class="cart-summary">
        <div class="summary-card">
          <h3>Order Summary</h3>
          <h6>Order # - 30</h6>
          <div class="summary-row">
            Name: Cardo Bent 
            <br>
            Email: cardo.bent45@gmail.com
           
          </div>
          <div class="summary-row">
            <button  class="btn unselected-btn ac-btn" :class="{'selected-btn': methodVal==='cod'}" @click="paymentMethod('cod')" type="radio">Cash On Delivery</button>
            <button class="btn unselected-btn ac-btn"  :class="{'selected-btn': methodVal==='wt'}" @click="paymentMethod('wt')"  type="radio">Wire Transfer</button>
            <span></span>
          </div>
          <div v-if="methodVal=='wt'" class="wt-details  ">
             <span @click="copyBank()">
               Bank: Sagicor
              <i class="fas fa-copy hover"></i>
            </span> 
            <br>
            <span @click="copyName()">
               Name: Manchester Institute Bookstore
              <i class="fas fa-copy hover"></i>
            </span> 
            <br>
            <span @click="copyBranch()">
               Branch: Mandeville
              <i class="fas fa-copy hover"></i>
            </span> 
            <br>
            <span @click="copyNumber()">
              Acct #: 12345678
              <i class="fas fa-copy hover"></i>
            </span> 


          </div>
          <div class="summary-total">
            <span>Total</span>
            <span>${{ total() }} JMD</span>
          </div>
          <!-- <button v-if="login.toLocaleString()==='true'" class="btn-checkout ">Proceed to Checkout</button>
          <NuxtLink to="login" v-else-if="login.toLocaleString()==='false' " class="btn-checkout bt-primary">Login to Checkout</NuxtLink> -->
          <button v-if="login === true" class="btn btn-success rounded-0 col-12  py-4 mt-5 "> Proceed to Checkout</button>
          <NuxtLink to="login" v-else-if="login === false " class="btn btn-danger rounded-0 col-12 mt-4 py-4">Login to Checkout</NuxtLink>
          <p class="payment-note">Secure payment options: Cash on Delivery or Bank Transfer.</p>
        </div>
      </aside>
    </div>
  </div>
</template>
<!-- style top -->
<style scoped>

.cart-wrapper {
  --primary-blue: #003366;
  --accent-gold: #FFD700;
  --white: #ffffff;
  --light-bg: #f8f9fa;
  --text-dark: #333;
  --text-muted: #777;
  
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', sans-serif;
}
.hover{
  cursor: pointer;
  background-color: #f0f4f8;
}
  .wt-details{
        border:2px dotted var(--primary-blue);
        padding: 13px;
        border-radius: 5px;
        background-color: #e1edf9;
        font-size: 14px;

  }
  .unselected-btn{
    color: var(--primary-blue);
    border:2px solid var(--light-bg);
    border-radius: 10;
    font-size: 12px;
    padding: 10px;
    width:120px;
  }
  .selected-btn{
    color: var(--primary-blue);
    border:2px solid var(--primary-blue);
    border-radius: 0;
    font-size: 12px;
    padding: 10px;
    width:120px;
  }
.breadcrumb-nav {
  margin-bottom: 1.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
}
.breadcrumb-nav i { font-size: 0.7rem; margin: 0 10px; }
.breadcrumb-nav a:hover { color: var(--primary-blue); text-decoration: underline; }

.page-title {
  color: var(--primary-blue);
  font-size: 2rem;
  margin-bottom: 2rem;
  font-weight: 800;
}

.cart-container {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
}

/* --- LEFT SIDE: CART ITEMS --- */
.items-list {
  background: var(--white);
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  overflow: hidden;
}

.cart-item {
  display: flex;
  gap: 40px;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
}

.item-img {
  width: 100px;
  height: 130px;
  background: #f0f4f8;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: var(--primary-blue);
  font-size: 1.5rem;
}

.item-category {
  font-size: 0.7rem;
  font-weight: 800;
  text-transform: uppercase;
  color: var(--primary-blue);
  background: #e6f0ff;
  padding: 2px 8px;
  border-radius: 4px;
}

.item-details h3 {
  font-size: 1.1rem;
  margin: 5px 0;
}

.author {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: 10px;
}

.btn-remove {
  background: none;
  border: none;
  color: #d9534f;
  font-size: 0.85rem;
  cursor: pointer;
  padding: 0;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 15px;
  background: var(--light-bg);
  padding: 5px 15px;
  border-radius: 50px;
  width: fit-content;
}

.item-quantity button {
  background: none;
  border: none;
  font-weight: bold;
  cursor: pointer;
  padding: 5px;
}

.item-price {
  font-weight: 800;
  text-align: right;
  font-size: 1.2rem;
  color: var(--primary-blue);
}

/* --- SUGGESTIONS --- */
.suggestions {
  margin-top: 2rem;
}
.suggestions h4 { margin-bottom: 1rem; color: var(--text-dark); }
.suggest-grid {
  display: flex;
  gap: 15px;
}
.suggest-item {
  background: var(--white);
  padding: 15px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
  border: 1px dashed #ccc;
}
.suggest-item button {
  background: var(--primary-blue);
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}

/* --- RIGHT SIDE: SUMMARY --- */
.summary-card {
  background: var(--white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  position: sticky;
  top: 100px;
}

.summary-card h3 { margin-bottom: 1.5rem; border-bottom: 2px solid var(--light-bg); padding-bottom: 10px; }

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 1rem;
  color: var(--text-muted);
}

.promo-box {
  display: flex;
  margin: 1.5rem 0;
}
.promo-box input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
}
.promo-box button {
  background: #333;
  color: white;
  border: none;
  padding: 0 15px;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  font-size: 1.4rem;
  font-weight: 800;
  color: var(--primary-blue);
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 2px dashed #eee;
}

.btn-checkout {
  width: 100%;
  background-color: var(--accent-gold);
  color: var(--primary-blue);
  border: none;
  padding: 1rem;
  border-radius: 8px;
  font-weight: 800;
  font-size: 1.1rem;
  cursor: pointer;
  margin-top: 1.5rem;
  transition: 0.3s;
}
.btn-checkout:hover { background-color: #e6c200; transform: translateY(-2px); }

.payment-note {
  font-size: 0.75rem;
  color: var(--text-muted);
  text-align: center;
  margin-top: 1rem;
}

/* --- MOBILE --- */
@media (max-width: 900px) {
  .cart-container { grid-template-columns: 1fr; }
  .cart-item { grid-template-columns: 80px 1fr; gap: 10px; }
  .item-quantity, .item-price { grid-column: 2; margin-top: 10px; }
  .item-price { text-align: left; }
}
</style>