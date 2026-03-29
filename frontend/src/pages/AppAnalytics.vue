<template>
  <div class="p-6 min-h-screen bg-gray-100">
    <div class="max-w-5xl mx-auto bg-white p-6 rounded shadow">
      <h2 class="text-2xl font-bold mb-4">Analytics</h2>
      <p v-if="user">Role: {{ user.role }}</p>

      <div v-if="loading">Loading analytics...</div>

      <!-- Summary Stat Cards -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div class="stat-card">Total Applications: {{ totalApplications }}</div>
        <div class="stat-card">Applied: {{ statusCounts.Applied || 0 }}</div>
        <div class="stat-card">Interview: {{ statusCounts.Interview || 0 }}</div>
        <div class="stat-card">Offer: {{ statusCounts.Offer || 0 }}</div>
        <div class="stat-card">Rejected: {{ statusCounts.Rejected || 0 }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import { getUser } from "../services/authService";
import applicationService from "../services/applicationService";

export default defineComponent({
  name: "AppAnalytics",
  data() {
    return {
      user: getUser(),
      applications: [],
      statusCounts: {},
      loading: true,
    };
  },
  computed: {
    totalApplications() {
      return this.applications.length;
    },
  },
  methods: {
    async loadAnalytics() {
      this.loading = true;
      try {
        const res = await applicationService.getApplications();
        this.applications = res.data;

        // Status counts for stat cards
        this.statusCounts = this.applications.reduce((acc, app) => {
          acc[app.status] = (acc[app.status] || 0) + 1;
          return acc;
        }, {});
      } catch (error) {
        console.error("Error loading analytics:", error.response?.data || error);
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.loadAnalytics();
  },
});
</script>

<style scoped>
.stat-card {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 8px;
  font-weight: bold;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
</style>