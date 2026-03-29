<template>
  <div class="application-card border rounded p-4 mb-3 shadow-sm bg-white flex justify-between items-center">
    <div>
      <p class="font-semibold text-lg">{{ application.position }}</p>
      <p class="text-gray-600">{{ application.company }}</p>
      <p class="text-sm text-gray-500">
        Status: <span :class="statusClass(application.status)">{{ application.status }}</span>
      </p>
      <p v-if="isAdmin" class="text-sm text-gray-500">
        User: {{ application.user?.name }} ({{ application.user?.role }})
      </p>
      <p class="text-xs text-gray-400">{{ formatDate(application.createdAt) }}</p>
    </div>

    <div class="flex gap-2 items-center">
      <!-- Status selector for Admin/Company -->
      <select
        v-if="isAdmin || isCompany"
        v-model="localStatus"
        @change="updateStatus"
        class="border rounded px-2 py-1 text-sm"
      >
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      <!-- Edit Button -->
      <button
        v-if="isAdmin || isCompany"
        @click="$emit('edit', application)"
        class="bg-blue-500 text-white px-2 py-1 rounded text-sm hover:bg-blue-600"
      >
        Edit
      </button>
    </div>
  </div>
</template>

<script>
import { updateApplication } from "../services/authService";

export default {
  name: "ApplicationCard",
  props: {
    application: { type: Object, required: true },
    isAdmin: { type: Boolean, default: false },
    isCompany: { type: Boolean, default: false },
  },
  data() {
    return {
      localStatus: this.application.status,
    };
  },
  methods: {
    statusClass(status) {
      switch (status) {
        case "Applied":
          return "text-gray-700";
        case "Interview":
          return "text-yellow-600";
        case "Offer":
          return "text-green-600";
        case "Rejected":
          return "text-red-600";
        default:
          return "";
      }
    },
    formatDate(date) {
      return new Date(date).toLocaleDateString();
    },
    async updateStatus() {
      try {
        await updateApplication(this.application._id, this.localStatus);
        this.application.status = this.localStatus;
      } catch (error) {
        console.error("Failed to update status:", error);
      }
    },
  },
};
</script>

<style scoped>
.application-card select {
  min-width: 100px;
}
</style>