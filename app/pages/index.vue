<script setup>
// This matches the filename created in server/api/excel.js
const { data: excelData, status, error } = await useFetch('/api/excel')
const searchValue = useState('searchValue', () => '')
const loadNumber = useState('loadNumber', () => 7)
const increase = () => {
    loadNumber.value = loadNumber.value + 4
}
const { checkCart, cart, removeFromCart, _changeQty, total, _checkedBook, clearCart, addToCart } = useCart()
const { searching, searchWord } = Share()

onMounted(() => {
    checkCart()
    console.log("Test" + cart)

})
watch(cart, (newCart) => {
    localStorage.setItem('cart', JSON.stringify(newCart))
}, { deep: true })

</script>


<style>
/* --- 1. VARIABLES & RESET --- */
:root {
    --primary-blue: #003366;
    /* Royal Blue */
    --accent-gold: #FFD700;
    /* Gold */
    --dark-text: #333333;
    --light-bg: #f8f9fa;
    --white: #ffffff;
    --transition: all 0.3s ease;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background-color: var(--light-bg);
    color: var(--dark-text);
    line-height: 1.6;
}

a {
    text-decoration: none;
    color: inherit;
}

ul {
    list-style: none;
}

/* --- 2. HEADER & NAVIGATION --- */
header {
    background-color: var(--white);
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.top-bar {
    background-color: var(--primary-blue);
    color: var(--white);
    padding: 0.5rem 5%;
    font-size: 0.9rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 5%;
}

.logo {
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--primary-blue);
    display: flex;
    align-items: center;
    gap: 10px;
}

.logo i {
    color: var(--accent-gold);
}

/* Search Bar Styles */
.search-bar {
    display: flex;
    background: var(--light-bg);
    border: 1px solid #ddd;
    border-radius: 50px;
    padding: 5px 20px;
    width: 40%;
    transition: var(--transition);
}

.search-bar:focus-within {
    border-color: var(--primary-blue);
}

.search-bar input {
    border: none;
    background: transparent;
    width: 100%;
    outline: none;
    padding: 5px;
    font-size: 1rem;
}

.nav-links {
    display: flex;
    gap: 25px;
}

.nav-links a {
    font-weight: 600;
    font-size: 1rem;
    color: #555;
    transition: var(--transition);
}

.nav-links a:hover {
    color: var(--primary-blue);
}

.btn-cart {
    position: relative;
    font-size: 1.3rem;
    color: var(--primary-blue);
}

.cart-count {
    position: absolute;
    top: -8px;
    right: -10px;
    background: var(--accent-gold);
    color: var(--primary-blue);
    font-size: 0.75rem;
    padding: 2px 6px;
    border-radius: 50%;
    font-weight: bold;
}

/* --- 3. HERO SECTION --- */
.hero {
    /* Using a gradient overlay on a placeholder educational image */
    background: linear-gradient(rgba(0, 51, 102, 0.85), rgba(0, 51, 102, 0.7)), url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
    background-size: cover;
    background-position: center;
    color: var(--white);
    padding: 6rem 5%;
    text-align: center;
    border-bottom: 5px solid var(--accent-gold);
}

.hero h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    font-weight: 800;
    letter-spacing: -1px;
}

.hero p {
    font-size: 1.3rem;
    margin-bottom: 2.5rem;
    opacity: 0.9;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
}

.hero-btns {
    display: flex;
    gap: 15px;
    justify-content: center;
}

.btn {
    padding: 14px 35px;
    border-radius: 50px;
    font-weight: bold;
    cursor: pointer;
    transition: var(--transition);
    border: none;
    font-size: 1rem;
}

.btn-primary {
    background-color: var(--accent-gold);
    color: var(--primary-blue);
}

.btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(255, 215, 0, 0.3);
}

.btn-outline {
    background-color: transparent;
    border: 2px solid var(--white);
    color: var(--white);
}

.btn-outline:hover {
    background-color: var(--white);
    color: var(--primary-blue);
}

/* --- 4. CATEGORIES (SHOP BY LEVEL) --- */
.section-container {
    padding: 4rem 5%;
}

.section-title {
    text-align: center;
    margin-bottom: 3rem;
    color: var(--primary-blue);
    font-size: 2.2rem;
    font-weight: 700;
}

.categories {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 25px;
}

.category-card {
    background: var(--white);
    padding: 2.5rem 1.5rem;
    text-align: center;
    border-radius: 15px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    transition: var(--transition);
    cursor: pointer;
    border: 1px solid #eee;
}

.category-card:hover {
    transform: translateY(-8px);
    border-color: var(--accent-gold);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.icon-box {
    width: 70px;
    height: 70px;
    background: #eef4fb;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    color: var(--primary-blue);
    font-size: 1.8rem;
}

.category-card h3 {
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
}

.category-card p {
    color: #777;
    font-size: 0.9rem;
}

/* --- 5. FEATURED PRODUCTS --- */
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 30px;
}

.product-card {
    background: var(--white);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
    transition: var(--transition);
    border: 1px solid #eee;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.product-img {
    height: 220px;
    background-color: #f0f0f0;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #aaa;
    position: relative;
}

/* Simulating a book cover */
.book-placeholder {
    width: 120px;
    height: 160px;
    background: var(--primary-blue);
    border-radius: 4px;
    box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    color: rgba(255, 255, 255, 0.8);
    text-align: center;
    padding: 10px;
    font-size: 0.8rem;
}

.product-info {
    padding: 1.5rem;
}

.badge {
    display: inline-block;
    background: #e6f0ff;
    color: var(--primary-blue);
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.75rem;
    margin-bottom: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
}

.product-info h3 {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
    color: #222;
    min-height: 50px;
}

.price {
    font-size: 1.3rem;
    font-weight: 800;
    color: var(--primary-blue);
    margin: 0.5rem 0 1rem;
    display: block;
}

/* --- 6. SERVICES BANNER --- */
.services-banner {
    background-color: var(--primary-blue);
    color: var(--white);
    padding: 4rem 5%;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
    text-align: center;
}

.service-item i {
    font-size: 2.5rem;
    color: var(--accent-gold);
    margin-bottom: 15px;
}

.service-item h3 {
    margin-bottom: 10px;
}

.service-item p {
    opacity: 0.8;
}

/* --- 7. FOOTER --- */
footer {
    background-color: #1a1a1a;
    color: #ccc;
    padding: 4rem 5% 1rem;
}

.footer-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 40px;
    margin-bottom: 3rem;
}

.footer-col h3 {
    color: var(--white);
    margin-bottom: 1.5rem;
    font-size: 1.2rem;
    border-left: 3px solid var(--accent-gold);
    padding-left: 10px;
}

.footer-col ul li {
    margin-bottom: 12px;
}

.footer-col ul li i {
    margin-right: 10px;
    color: var(--accent-gold);
    width: 20px;
}

.footer-col ul li a:hover {
    color: var(--accent-gold);
    text-decoration: underline;
}

.copyright {
    text-align: center;
    border-top: 1px solid #333;
    padding-top: 2rem;
    font-size: 0.9rem;
}

/* --- MOBILE RESPONSIVENESS --- */
@media (max-width: 768px) {

    .nav-links,
    .search-bar {
        display: none;
    }

    /* Simplified for mobile demo */
    .hero h1 {
        font-size: 2.2rem;
    }

    .hero p {
        font-size: 1rem;
    }

    .hero-btns {
        flex-direction: column;
    }
}
</style>
<template>
    <div>

        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Manchester Institute Bookstore | Mandeville, Jamaica</title>
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">


        </head>

        <body>



            <section class="hero" v-if="searchWord==''">
                <h1>Jamaican Education Starts Here.</h1>
                <p>Your trusted source for Ministry-approved textbooks, from Early Childhood to Sixth Form.</p>
                <div class="hero-btns">
                    <button class="btn btn-primary">Shop High School</button>
                    <button class="btn btn-outline">Upload Booklist</button>
                </div>
            </section>

            <!-- <section class="section-container">
        <h2 class="section-title">Shop by Grade Level</h2>
        <div class="categories">
            <div class="category-card">
                <div class="icon-box"><i class="fas fa-child"></i></div>
                <h3>Basic School</h3>
                <p>Phonics, Coloring, Early Science</p>
            </div>
            
            <div class="category-card">
                <div class="icon-box"><i class="fas fa-school"></i></div>
                <h3>Primary (PEP)</h3>
                <p>Grades 1-6 Ability Tests & Curriculum</p>
            </div>

            <div class="category-card">
                <div class="icon-box"><i class="fas fa-user-graduate"></i></div>
                <h3>High School (CSEC)</h3>
                <p>Math, English, Sciences & Arts</p>
            </div>

            <div class="category-card">
                <div class="icon-box"><i class="fas fa-university"></i></div>
                <h3>Sixth Form (CAPE)</h3>
                <p>Advanced Proficiency Resources</p>
            </div>
        </div>
    </section> -->

            <section class="section-container gap-3" style="background-color: #fff;">


                <h2 v-if="searchWord==''" class="section-title">Popular This Term  </h2>
                <h2 v-else class="section-title">Your Search  </h2>
                <div class="products-grid mb-5">
                    <div v-if="searchWord == ''" v-for="(items, index) in excelData" :key='index' class="product-card"
                        :class="{ 'd-none': index > loadNumber }">
                        <div class="product-img">
                            <img :src="items.ImgPath" alt="" style="width:200px;height:250px">

                        </div>
                        <div class="text-center product-info">
                            <h3>{{ items.Name }}</h3>
                            <span class="price">${{ items.price }}</span>
                            <button @click="addToCart(items)" class="btn btn-primary"
                                style="width:100%; font-size:0.9rem; padding: 10px;">Add to Cart</button>
                        </div>
                    </div>
                </div>
                 <div v-if="searchWord!=''" class="d-flex col-12 flex-wrap">
                        <div v-for="(items, index) in excelData" class="">
                            <div v-if="items.Name.toString().toLowerCase().includes(searchWord.toString().toLowerCase())" class="product-card m-4">
                                <div class="product-img">
                                    <img :src="items.ImgPath" alt="" style="width:200px;height:250px">

                                </div>
                                <div class="text-center product-info">
                                    <h3>{{ items.Name }}</h3>
                                    <span class="price">${{ items.price }}</span>
                                    <button @click="addToCart(items)" class="btn btn-primary"
                                        style="width:100%; font-size:0.9rem; padding: 10px;">Add to Cart</button>
                                </div>
                            </div>

                        </div>
                    </div>
                <div class="d-flex">
                    {{ searchValue }}
                    <button class="btn text-primary ms-auto float-right " @click="increase">View More</button>
                </div>
           
            </section>

            <section class="services-banner">
                <div class="service-item">
                    <i class="fas fa-camera"></i>
                    <h3>Snap & Send</h3>
                    <p>Upload a photo of your booklist and we'll pick it for you.</p>
                </div>
                <div class="service-item">
                    <i class="fas fa-store"></i>
                    <h3>Click & Collect</h3>
                    <p>Order online, pick up at 3 ½ Caledonia Road.</p>
                </div>
                <div class="service-item">
                    <i class="fas fa-book"></i>
                    <h3>Used Book Exchange</h3>
                    <p>Bring in old texts for store credit (Conditions Apply).</p>
                </div>
            </section>
        <Footer/>
            


        </body>

        </html>
    </div>
</template>
