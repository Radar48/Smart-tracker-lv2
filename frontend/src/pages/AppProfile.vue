<template>
  <div class="p-6 min-h-screen bg-gray-100">
    <div class="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h2 class="text-2xl font-bold mb-4">My Profile</h2>

      <div v-if="user">
        <p><strong>Name:</strong> {{ user.name }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Role:</strong> {{ user.role }}</p>

        <!-- Only allow editing own profile -->
        <form v-if="user.role !== 'admin'" @submit.prevent="updateProfile" class="mt-4 space-y-3">
          <input v-model="updatedName" class="input" placeholder="Name" />
          <input v-model="updatedEmail" type="email" class="input" placeholder="Email" />
          <button class="btn bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">Update Profile</button>
        </form>
      </div>

      <div v-else>
        <p>Loading profile...</p>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import { getUser, updateProfile } from "../services/authService";

export default defineComponent({
  name: "AppProfile",
  data() {
    const user = getUser();
    return {
      user,
      updatedName: user?.name || "",
      updatedEmail: user?.email || "",
    };
  },
  methods: {
    async updateProfile() {
      try {
        const updated = await updateProfile({
          name: this.updatedName,
          email: this.updatedEmail,
        });
        this.user = updated.user;
        localStorage.setItem("user", JSON.stringify(updated.user)); 
        alert("Profile updated successfully!");
      } catch (error) {
        console.error("Update Failed: ", error.response?.data || error.message);
      }
    },
  },
});
</script>

<style scoped>
.input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.btn {
  cursor: pointer;
}
</style>