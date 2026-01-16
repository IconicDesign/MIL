<template>
    <!-- NAVBAR INDEX -->
    <header>
        <div class="top-bar">
            <span><i class="fas fa-map-marker-alt"></i> Mandeville, Manchester</span>
            <span><i class="fas fa-clock"></i> Mon-Fri: 8:30am - 5:00pm</span>
        </div>
        <div class="nav-container">
            <a href="#" class="logo">
                <i class="fas fa-book-reader"></i> Manchester<br>Institute
            </a>

            <div class="search-bar">
                <input type="text"  placeholder="Search by ISBN, Title, or Grade..."
                    v-model="searchKey">
                <button @click="searching(searchKey)" style="background:none; border:none; cursor:pointer;"><i class="fas fa-search"
                        style="color:var(--primary-blue)"></i></button>
            </div>
            <div class="nav-links">
                <NuxtLink to="/">Home </NuxtLink>
                <NuxtLink to="product">Product </NuxtLink>
                <NuxtLink to="About">About Us </NuxtLink>
                <NuxtLink to="Contact">Contact </NuxtLink>
                <NuxtLink class=" text-success border px-2 rounded-2" to="SignUp">Login </NuxtLink>
            </div>
            <NuxtLink to="Cart">

                <a href="#" class="btn-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="cart-count">{{ cart.length }}</span>
                </a>
            </NuxtLink>
        </div>
    </header>


</template>

<script setup>
const searchKey = useState('searchKey', () =>  '' )


const {searching,searchWord } = Share()
const { checkCart, cart, removeFromCart, _changeQty, total, _checkedBook, clearCart, addToCart } = useCart()

</script>