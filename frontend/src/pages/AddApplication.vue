<template>
    <div class="p-6 min-h-screen bg-gray-100">
        <div class="max-w-3xl mx-auto bg-white p-6 rounded shadow">
            <h2 class="text-2xl font-bold mb-4">Applications</h2>

            <!-- User can create their own applications -->
            <div v-if="user && user.role === 'user'" class="mb-6">
                <h3 class="text-lg font-semibold mb-2">Add New Application</h3>
                <form @submit.prevent="addApplication">
                    <input v-model="newApp.title" placeholder="Job Title" class="border p-2 mr-2" />
                    <input v-model="newApp.company" placeholder="Company Name" class="border p-2 mr-2" />
                    <select v-model="newApp.status" class="border p-2 mr-2">
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                    <button type="submit" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                        Add Application
                    </button>
                </form>
            </div>

            <!-- Company can view applications sent -->
            <div v-if="user && user.role === 'company'" class="mb-6">
                <h3 class="text-lg font-semibold mb-2">Applications Received</h3>
                <ul>
                    <li v-for="app in applications" :key="app._id" class="border p-4 rounded mb-3">
                        <p class="font-semibold">{{ app.title }} at {{ app.company }}</p>
                        <p class="text-sm text-gray-500">Submitted by: {{ app.user?.name }}</p>
                        <p>Status: {{ app.status }}</p>
                    </li>
                </ul>
            </div>

            <!-- Admin can view all applications -->
            <div v-if="user && user.role === 'admin'" class="mb-6">
                <h3 class="text-lg font-semibold mb-2">All Applications</h3>
                <ul>
                    <li v-for="app in applications" :key="app._id" class="border p-4 rounded mb-3">
                    <p class="font-semibold">{{ app.title }} at {{ app.company }}</p>
                    <p class="text-sm text-gray-500">Submitted by: {{ app.user?.name }}</p>
                    <p>Status: {{ app.status }}</p>
                    </li>
                </ul>
            </div>

            <!-- User can view and manage their own applications -->
            <div v-if="user && user.role === 'user'">
                <h3 class="text-lg font-semibold mb-2">My Applications</h3>
                <ul>
                    <li v-for="app in applications" :key="app._id" class="border p-4 rounded mb-3 flex justify-between">
                        <div>
                        <p class="font-semibold">{{ app.title }} at {{ app.company }}</p>
                        <p>Status: {{ app.status }}</p>
                        </div>
                        <div>
                        <button @click="editApplication(app)" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Edit</button>
                        <button @click="deleteApplication(app)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script>
import { defineComponent } from "vue";
import apiClient from "../services/api"; 
import { getUser } from "../services/authService";

export default defineComponent({
    name: "AddApplication",
    data() {
        return {
            user: getUser(),
            applications: [],
            newApp: { title: "", company: "", status: "pending" }
        };
    },
    methods: {
        async loadApplications() {
            try {
                const res = await apiClient.get("/applications");
                this.applications = res.data;
            } catch (error) {
                console.error("Error loading applications:", error);
            }
        },
        async addApplication() {
            try {
                const res = await apiClient.post("/applications", this.newApp);
                this.applications.push(res.data);
                this.newApp = { title: "", company: "", status: "pending" };
            } catch (error) {
                console.error("Error adding application:", error);
            }
        },
        async editApplication(app) {
            const newStatus = prompt("Update status:", app.status);
            if (newStatus) {
                try {
                const res = await apiClient.put(`/applications/${app._id}`, { status: newStatus });
                const index = this.applications.findIndex(a => a._id === app._id);
                this.applications[index] = res.data;
                } catch (error) {
                console.error("Error updating application:", error);
                }
            }
        },
        async deleteApplication(app) {
            if (confirm(`Delete Application: ${app.title}?`)) {
                try {
                await apiClient.delete(`/applications/${app._id}`);
                this.applications = this.applications.filter(a => a._id !== app._id);
                } catch (error) {
                console.error("Error deleting application:", error);
                }
            }
        }
    },
    mounted() {
        this.loadApplications();
    }
});
</script>