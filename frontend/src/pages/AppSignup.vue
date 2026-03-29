<template>
    <div class="signup-page min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 p-4">
        <div class="signup-card bg-white p-10 rounded-2xl shadow-xl w-full max-w-md transform transition-transform duration-300 hover:scale-105">
        
        <h2 class="text-3xl font-extrabold mb-6 text-center text-gray-800">Create Account</h2>

        <form @submit.prevent="register" class="space-y-5">
            <!-- Name -->
            <div>
                <label class="block text-gray-700 font-medium mb-1">Full Name</label>
                <input v-model="name" type="text" placeholder="John Doe" required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition"/>
            </div>

            <!-- Email -->
            <div>
                <label class="block text-gray-700 font-medium mb-1">Email</label>
                <input v-model="email" type="email" placeholder="email@example.com" required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition"/>
            </div>

            <!-- Password -->
            <div>
                <label class="block text-gray-700 font-medium mb-1">Password</label>
                <input type="password" v-model="password" placeholder="********" required
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition"/>
            </div>

            <!-- Role Selector -->
            <div>
                <label class="block text-gray-700 font-medium mb-1">Role</label>
                <select v-model="role"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none shadow-sm transition">
                    <option value="user">User</option>
                    <option value="company">Company</option>
                    <option value="admin">Admin</option>
                </select>
            </div>

            <!-- Submit Button -->
            <button type="submit"
                class="w-full py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300">
            Sign Up
            </button>
        </form>

        <p class="mt-6 text-center text-gray-600">
            Already have an account? 
            <router-link to="/login" class="text-blue-500 font-semibold hover:underline">Login</router-link>
        </p>

        </div>
    </div>
</template>

<script>
import { signup } from '../services/authService';

export default {
    data() {
        return {
            name: '',
            email: '',
            password: '',
            role: 'user'
        };
    },
    methods: {
        async register() {
            try {
                const res = await signup({
                    name: this.name,
                    email: this.email,
                    password: this.password,
                    role: this.role
                });

                if (res.user) {
                    alert('Signup successful! Please login.');
                    this.$router.push('/login');
                } else {
                    alert('Signup failed: ' + (res.message || 'Unknown error'));
                }
            } catch (err) {
                alert('Error: ' + err.message);
            }
        }
    }
}
</script>

<style scoped>
.signup-page {
    font-family: 'Inter', sans-serif;
}

.signup-card {
    border: 1px solid #e2e8f0;
}

input:focus, select:focus {
    outline: none;
}

button:focus {
    outline: none;
}
</style>