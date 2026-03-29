<template>
  <div :class="pageContainer">
    <div :class="cardContainer">
      <h2 :class="heading">Login</h2>

      <form @submit.prevent="handleLogin" :class="formClass">
        <input v-model="email" type="email" placeholder="Email" required :class="inputClass('purple')" />
        <input v-model="password" type="password" placeholder="Password" required :class="inputClass('blue')" />

        <button type="submit" :class="buttonClass">Login</button>
      </form>

      <p :class="footerText">
        Don't have an account?
        <router-link to="/signup" :class="footerLink">Sign Up</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import { login } from '../services/authService';

export default {
  data() {
    return {
      email: '',
      password: '',

      // Styling 
      pageContainer: "min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4",
      cardContainer: "bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-gray-100 transform transition-transform duration-300 hover:scale-105",
      heading: "text-3xl font-extrabold mb-6 text-center text-gray-800",
      formClass: "flex flex-col space-y-4",
      buttonClass: "w-full py-3 bg-gradient-to-r from-pink-300 via-purple-300 to-blue-300 text-white font-semibold rounded-xl shadow-lg hover:from-pink-400 hover:via-purple-400 hover:to-blue-400 hover:shadow-xl transition-all duration-300",
      footerText: "mt-6 text-center text-gray-600",
      footerLink: "text-purple-500 font-medium hover:underline"
    };
  },
  methods: {
    inputClass(color) {
      const colors = {
        pink: "focus:ring-pink-300 border-pink-200",
        purple: "focus:ring-purple-300 border-purple-200",
        blue: "focus:ring-blue-300 border-blue-200",
        green: "focus:ring-green-300 border-green-200"
      };
      return `w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 shadow-sm transition ${colors[color] || ''}`;
    },
    async handleLogin() {
      try {
        const res = await login({ email: this.email, password: this.password });

        if(res.token) {
          alert('Login successful!');
          this.$router.push('/');
        } else {
          alert('Login failed: ' + (res.message || 'Invalid credentials'));
        }
      } catch(err) {
        alert('Error: ' + err.message);
      }
    }
  }
}
</script>