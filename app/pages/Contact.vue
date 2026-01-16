<script setup>
// Setting page meta tags and importing FontAwesome for this page
useHead({
  title: 'Contact Us | Manchester Institute Bookstore',
  meta: [
    { name: 'description', content: 'Connect with Manchester Institute Bookstore on WhatsApp and Facebook.' }
  ],
  link: [
    { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' }
  ]
})
</script>

<template>
  <div class="contact-page">
    
    <div class="contact-hero">
      <div class="hero-content">
        <h1>Let's Get Connected</h1>
        <p>Need help with a booklist? Chat with us instantly.</p>
      </div>
    </div>

    <div class="content-container">
      
      <div class="social-grid">
        
        <a href="https://wa.me/18769630907" target="_blank" class="social-card whatsapp">
          <div class="icon-wrapper">
            <i class="fab fa-whatsapp"></i>
          </div>
          <div class="card-text">
            <h3>WhatsApp Us</h3>
            <p>Send a photo of your booklist for a quick quote.</p>
            <span class="action-text">Chat Now <i class="fas fa-arrow-right"></i></span>
          </div>
        </a>

        <a href="https://facebook.com" target="_blank" class="social-card facebook">
          <div class="icon-wrapper">
            <i class="fab fa-facebook-f"></i>
          </div>
          <div class="card-text">
            <h3>Facebook</h3>
            <p>Follow us for new arrivals and back-to-school deals.</p>
            <span class="action-text">Visit Page <i class="fas fa-arrow-right"></i></span>
          </div>
        </a>

        <a href="https://instagram.com" target="_blank" class="social-card instagram">
          <div class="icon-wrapper">
            <i class="fab fa-instagram"></i>
          </div>
          <div class="card-text">
            <h3>Instagram</h3>
            <p>See inside the store and check daily updates.</p>
            <span class="action-text">Follow Us <i class="fas fa-arrow-right"></i></span>
          </div>
        </a>
      </div>

      <div class="info-section">
        <div class="info-box">
          <h2><i class="fas fa-map-marker-alt"></i> Visit the Store</h2>
          <p>
            <strong>Manchester Institute Bookstore</strong><br>
            3 ½ Caledonia Road<br>
            Mandeville, Manchester<br>
            Jamaica
          </p>
        </div>

        <div class="info-box">
          <h2><i class="fas fa-clock"></i> Opening Hours</h2>
          <ul>
            <li><strong>Mon - Fri:</strong> 8:30 AM – 5:00 PM</li>
            <li><strong>Sat:</strong> 9:00 AM – 3:00 PM</li>
            <li><strong>Sun:</strong> Closed</li>
          </ul>
        </div>
      </div>

    </div>
        <Footer/>

  </div>
</template>

<style scoped>
/* --- THEME VARIABLES --- */
/* In a real Nuxt app, these should be in your assets/css/main.css, 
   but defining here for standalone functionality */
.contact-page {
  --primary-blue: #003366;
  --accent-gold: #FFD700;
  --white: #ffffff;
  --light-bg: #f4f6f8;
  --text-dark: #333;
  
  /* Social Brand Colors */
  --whatsapp-green: #25D366;
  --facebook-blue: #1877F2;
  --insta-gradient: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  
  font-family: 'Segoe UI', sans-serif;
  background-color: var(--light-bg);
  min-height: 100vh;
  padding-bottom: 4rem;
}

/* --- HERO SECTION --- */
.contact-hero {
  background: linear-gradient(135deg, var(--primary-blue) 0%, #002244 100%);
  color: var(--white);
  padding: 4rem 1rem;
  text-align: center;
  border-bottom: 5px solid var(--accent-gold);
}

.hero-content h1 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

.hero-content p {
  font-size: 1.1rem;
  opacity: 0.9;
}

/* --- MAIN CONTAINER --- */
.content-container {
  max-width: 1000px;
  margin: -40px auto 0; /* Overlap effect */
  padding: 0 20px;
  position: relative;
  z-index: 10;
}

/* --- SOCIAL GRID --- */
.social-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.social-card {
  background: var(--white);
  border-radius: 12px;
  padding: 2rem;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  text-decoration: none;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(0,0,0,0.05);
  overflow: hidden;
  position: relative;
}

.social-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.1);
}

/* Icon Styles */
.icon-wrapper {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: var(--white);
  flex-shrink: 0;
}

.whatsapp .icon-wrapper { background-color: var(--whatsapp-green); }
.facebook .icon-wrapper { background-color: var(--facebook-blue); }
.instagram .icon-wrapper { background: var(--insta-gradient); }

/* Text Styles */
.card-text h3 {
  color: var(--text-dark);
  font-size: 1.2rem;
  margin-bottom: 4px;
}

.card-text p {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 10px;
  line-height: 1.4;
}

.action-text {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.whatsapp .action-text { color: var(--whatsapp-green); }
.facebook .action-text { color: var(--facebook-blue); }
.instagram .action-text { color: #cc2366; }

/* --- INFO SECTION (Address/Hours) --- */
.info-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.info-box {
  background: var(--white);
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
  border-left: 4px solid var(--primary-blue);
}

.info-box h2 {
  font-size: 1.2rem;
  color: var(--primary-blue);
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.info-box p, .info-box li {
  color: #555;
  line-height: 1.6;
}

.info-box ul {
  list-style: none;
  padding: 0;
}

.info-box li {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding: 8px 0;
}

.info-box li:last-child {
  border-bottom: none;
}

/* --- RESPONSIVE --- */
@media (max-width: 768px) {
  .info-section {
    grid-template-columns: 1fr;
  }
  .content-container {
    padding: 0 15px;
  }
}
</style>