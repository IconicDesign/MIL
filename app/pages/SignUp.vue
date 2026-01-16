<script setup>
// Reactive form state
const form = ref({
  fullName: '',
  email: '',
  telephone: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false
})

// Loading and Error states
const isLoading = ref(false)
const errorMessage = ref('')

const handleSignup = async () => {
  if (form.value.password !== form.value.confirmPassword) {
    errorMessage.value = "Passwords do not match!"
    return
  }
  
  isLoading.value = true
  errorMessage.value = ""

  // Simulate API Call
  setTimeout(() => {
    isLoading.value = false
    alert("Account created successfully! Welcome to Manchester Institute Bookstore.")
    // navigateTo('/login') 
  }, 1500)
}

useHead({
  title: 'Create Account | Manchester Institute Bookstore',
  link: [{ rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css' }]
})
</script>

<template>
  <div class="auth-page">
    <div class="auth-container">
      
      <div class="auth-info">
        <div class="logo">
          <i class="fas fa-book-reader"></i>
          <span>Manchester Institute</span>
        </div>
        <h2>Join our student community</h2>
        <p>Create an account to track orders, save booklists, and get notified about back-to-school sales.</p>
        
        <div class="benefits">
          <div class="benefit-item">
            <i class="fas fa-check-circle"></i> 
            <span>Save school booklists for later</span>
          </div>
          <div class="benefit-item">
            <i class="fas fa-check-circle"></i> 
            <span>Faster checkout for term supplies</span>
          </div>
        </div>
      </div>

      <div class="auth-form-box ">
        <div class="form-header">
          <h1>Create Account</h1>
          <p>Already have one? <NuxtLink to="/login">Login here</NuxtLink></p>
        </div>

        <form @submit.prevent="handleSignup">
          <div class="input-group  ">
            <div class="input-wrapper">
              <i class="fas fa-user"></i>
              <input v-model="form.fullName"class="ms-auto input-200"  type="text" placeholder="Enter your full name" required>
            </div>
          </div>

          <div class="input-group">
            <div class="input-wrapper">
              <i class="fas fa-envelope"></i>
              <input v-model="form.email" class="ms-auto input-200" type="email" placeholder="email@example.com" required>
            </div>
          </div>

          <div class="input-group">
            <div class="input-wrapper">
              <i class="fas fa-phone"></i>
              <input v-model="form.telephone" class="ms-auto input-200" type="tel" placeholder="876-000-0000" required>
            </div>
          </div>

          <div class="input-group">
            <div class="input-wrapper">
              <i class="fas fa-lock"></i>
              <input v-model="form.password" class="ms-auto input-200" type="password" placeholder="••••••••" required>
            </div>
          </div>

          <div class="input-group">
            <div class="input-wrapper">
              <i class="fas fa-shield-alt"></i>
              <input v-model="form.confirmPassword" class="ms-auto input-200" type="password" placeholder="••••••••" required>
            </div>
          </div>

          <div v-if="errorMessage" class="error-msg">
            {{ errorMessage }}
          </div>

          <button type="submit" class="btn-signup" :disabled="isLoading">
            <span v-if="!isLoading">Create Account</span>
            <span v-else><i class="fas fa-spinner fa-spin"></i> Processing...</span>
          </button>

          <p class="terms">
            By signing up, you agree to our <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>.
          </p>
        </form>
      </div>

    </div>
  </div>
  <Footer/>
</template>

<style scoped>
.auth-page {
  --primary-blue: #003366;
  --accent-gold: #FFD700;
  --white: #ffffff;
  --light-bg: #f0f2f5;
  
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--light-bg);
  font-family: 'Segoe UI', sans-serif;
  padding: 20px;
}

.auth-container {
  display: grid;
  grid-template-columns: 400px 1fr;
  max-width: 1000px;
  width: 100%;
  background: var(--white);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.1);
}

/* --- LEFT SIDE (Info) --- */
.auth-info {
  background: linear-gradient(135deg, var(--primary-blue) 0%, #001a33 100%);
  color: var(--white);
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 1.2rem;
  margin-bottom: 2rem;
  color: var(--accent-gold);
}

.auth-info h2 { font-size: 1.8rem; margin-bottom: 1rem; }
.auth-info p { opacity: 0.8; line-height: 1.6; margin-bottom: 2rem; }

.benefit-item {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
  font-size: 0.9rem;
}
.benefit-item i { color: var(--accent-gold); }

/* --- RIGHT SIDE (Form) --- */
.auth-form-box {
  padding: 3rem;
}

.form-header { margin-bottom: 2rem; }
.form-header h1 { font-size: 2rem; color: var(--primary-blue); margin-bottom: 5px; }
.form-header p { color: #777; font-size: 0.95rem; }
.form-header a { color: var(--primary-blue); font-weight: 700; text-decoration: none; }

.input-group {display:flex; margin-bottom: 0.5rem; width: 100%;}
.input-group label { display: block; font-size: 0.85rem; font-weight: 700; margin-bottom: 5px; color: #555; }

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
   width: 100%;
}

.input-wrapper i {
  position: absolute;
  left: 15px;
  color: #aaa;
  font-size: 0.9rem;
}

.input-wrapper input {
  width: 100%;
  padding: 12px 15px 12px 45px;
  border: 2px solid #eee;
  border-radius: 10px;
  font-size: 1rem;
  transition: 0.3s;
}

.input-wrapper input:focus {
  border-color: var(--primary-blue);
  outline: none;
  background: #fdfdfd;
}

.error-msg {
  color: #d9534f;
  background: #fdf2f2;
  padding: 10px;
  border-radius: 5px;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  border-left: 4px solid #d9534f;
}

.btn-signup {
  width: 100%;
  background: var(--primary-blue);
  color: white;
  padding: 14px;
  border: none;
  border-radius: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: 0.3s;
  margin-top: 10px;
}

.btn-signup:hover { background: #002244; transform: translateY(-2px); }
.btn-signup:disabled { opacity: 0.7; cursor: not-allowed; }

.terms {
  margin-top: 1.5rem;
  font-size: 0.75rem;
  color: #999;
  text-align: center;
}

/* --- MOBILE --- */
@media (max-width: 768px) {
  .auth-container { grid-template-columns: 1fr; }
  .auth-info { display: none; }
  .auth-form-box { padding: 2rem; }
}
</style>