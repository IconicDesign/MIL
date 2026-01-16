<script setup>
useHead({
  title: 'About Us | Manchester Institute Bookstore',
  meta: [
    { name: 'description', content: 'Providing quality educational resources to the students of Manchester and beyond for over a decade.' }
  ],
  link: [
    { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' }
  ]
})

const stats = [
  { label: 'Years Serving Jamaica', value: '15+' },
  { label: 'Schools Partnered', value: '40+' },
  { label: 'Books in Stock', value: '5,000+' },
  { label: 'Happy Students', value: '10k+' },
]
</script>

<template>
  <div class="about-page">
    
    <section class="about-hero">
      <div class="container">
        <span class="subtitle">Our Story</span>
        <h1>Empowering the Next Generation of Jamaicans</h1>
      </div>
    </section>

    <section class="mission-section container">
      <div class="mission-grid">
        <div class="mission-text">
          <h2>Serving Central Jamaica Since 2009</h2>
          <p>
            Located in the heart of Mandeville, <strong>Manchester Institute Bookstore</strong> started with a simple mission: 
            to ensure that every student, from Basic School to CAPE, has access to the tools they need to excel.
          </p>
          <p>
            We don't just sell books; we partner with parents and educators to navigate the 
            Ministry of Education's curriculum. Whether it's the latest PEP practice papers or 
            specialized CSEC lab manuals, we pride ourselves on being the first to stock 
            approved titles from publishers like Carlong, Macmillan, and JPH.
          </p>
          
          <div class="stats-grid">
            <div v-for="stat in stats" :key="stat.label" class="stat-item">
              <span class="stat-value">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>
        <div class="mission-image">
          <div class="image-placeholder">
            <i class="fas fa-graduation-cap"></i>
          </div>
        </div>
      </div>
    </section>

    <section class="values-section">
      <div class="container">
        <h2 class="section-title">Why Choose Us?</h2>
        <div class="values-grid">
          <div class="value-card">
            <i class="fas fa-check-double"></i>
            <h3>Curriculum Aligned</h3>
            <p>We work closely with local schools to ensure our stock matches the current term's booklists exactly.</p>
          </div>
          <div class="value-card">
            <i class="fas fa-hand-holding-heart"></i>
            <h3>Community Focused</h3>
            <p>From Mandeville to Christiana, we support local educational initiatives and school fairs.</p>
          </div>
          <div class="value-card">
            <i class="fas fa-shuttle-van"></i>
            <h3>Reliable Service</h3>
            <p>With our "Snap & Send" booklist service, we take the stress out of back-to-school shopping.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-cta container">
      <div class="cta-box">
        <h2>Ready to start the new term?</h2>
        <p>Visit us at 3 ½ Caledonia Road or browse our digital booklist directory.</p>
        <div class="cta-btns">
          <NuxtLink to="/" class="btn-primary">View Booklists</NuxtLink>
          <NuxtLink to="/contact" class="btn-outline">Contact Us</NuxtLink>
        </div>
      </div>
    </section>
        <Footer/>


  </div>
</template>

<style scoped>
.about-page {
  --primary-blue: #003366;
  --accent-gold: #FFD700;
  --white: #ffffff;
  --light-bg: #fdfdfd;
  --text-grey: #555;
  
  font-family: 'Segoe UI', sans-serif;
  color: #333;
  line-height: 1.7;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}

/* --- HERO --- */
.about-hero {
  background: linear-gradient(rgba(0, 51, 102, 0.9), rgba(0, 51, 102, 0.9)), 
              url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200');
  background-size: cover;
  background-position: center;
  color: var(--white);
  padding: 6rem 0;
  text-align: center;
  border-bottom: 6px solid var(--accent-gold);
}

.subtitle {
  text-transform: uppercase;
  letter-spacing: 2px;
  font-weight: 700;
  color: var(--accent-gold);
  display: block;
  margin-bottom: 1rem;
}

.about-hero h1 {
  font-size: 3rem;
  font-weight: 800;
  max-width: 800px;
  margin: 0 auto;
}

/* --- MISSION SECTION --- */
.mission-section {
  padding: 5rem 0;
}

.mission-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;
}

.mission-text h2 {
  color: var(--primary-blue);
  font-size: 2rem;
  margin-bottom: 1.5rem;
}

.mission-text p {
  margin-bottom: 1.2rem;
  font-size: 1.1rem;
  color: var(--text-grey);
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-top: 2rem;
}

.stat-item {
  background: #f0f4f8;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.8rem;
  font-weight: 800;
  color: var(--primary-blue);
}

.stat-label {
  font-size: 0.85rem;
  font-weight: 600;
  color: #666;
}

.image-placeholder {
  background: #e1e8f0;
  height: 400px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 5rem;
  color: var(--primary-blue);
  box-shadow: 20px 20px 0 var(--accent-gold);
}

/* --- VALUES --- */
.values-section {
  background-color: var(--primary-blue);
  color: var(--white);
  padding: 5rem 0;
}

.section-title {
  text-align: center;
  margin-bottom: 3rem;
  font-size: 2.2rem;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.value-card {
  text-align: center;
  padding: 2rem;
}

.value-card i {
  font-size: 2.5rem;
  color: var(--accent-gold);
  margin-bottom: 1.5rem;
}

.value-card h3 {
  margin-bottom: 1rem;
}

.value-card p {
  opacity: 0.8;
  font-size: 0.95rem;
}

/* --- CTA BOX --- */
.about-cta {
  padding: 5rem 0;
}

.cta-box {
  background: var(--accent-gold);
  padding: 4rem 2rem;
  border-radius: 20px;
  text-align: center;
  color: var(--primary-blue);
}

.cta-box h2 { font-size: 2.2rem; font-weight: 800; margin-bottom: 1rem; }
.cta-box p { font-size: 1.2rem; margin-bottom: 2rem; font-weight: 600; }

.cta-btns {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-primary {
  background: var(--primary-blue);
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  font-weight: 700;
}

.btn-outline {
  border: 2px solid var(--primary-blue);
  padding: 10px 30px;
  border-radius: 50px;
  font-weight: 700;
}

/* --- RESPONSIVE --- */
@media (max-width: 768px) {
  .mission-grid { grid-template-columns: 1fr; }
  .about-hero h1 { font-size: 2rem; }
  .image-placeholder { height: 250px; box-shadow: 10px 10px 0 var(--accent-gold); }
  .cta-btns { flex-direction: column; }
}
</style>