<template>
  <div class="p-6 min-h-screen bg-gray-100">
    <div class="max-w-4xl mx-auto bg-white p-6 rounded shadow">
      <h2 class="text-2xl font-bold mb-4">Jobs</h2>

      <!-- Create Job Form (Company/Admin only) -->
      <div v-if="user && (user.role === 'company' || user.role === 'admin')" class="mb-6">
        <h3 class="text-lg font-semibold mb-2">Add New Job</h3>
        <form @submit.prevent="addJob">
          <input v-model="newJob.title" placeholder="Job Title" class="border p-2 mr-2" />
          <input v-model="newJob.company" placeholder="Company Name" class="border p-2 mr-2" />
          <button type="submit" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
            Add Job
          </button>
        </form>
      </div>

      <div v-if="loading">Loading jobs...</div>

      <div v-else>
        <div v-if="jobs.length === 0" class="text-gray-500">No jobs available.</div>

        <ul>
          <li
            v-for="job in jobs"
            :key="job._id"
            class="border p-4 rounded mb-3 flex justify-between items-center"
          >
            <div>
              <p class="font-semibold">{{ job.title }}</p>
              <p class="text-gray-600">{{ job.company }}</p>
              <p class="text-sm text-gray-500">Posted by: {{ job.user?.name }}</p>
            </div>

            <!-- Company can edit/delete their own jobs -->
            <div v-if="user && user.role === 'company' && job.user._id === user._id">
              <button @click="editJob(job)" class="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                Edit
              </button>
              <button @click="deleteJob(job)" class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                Delete
              </button>
            </div>

            <!-- Admin can edit any job -->
            <div v-else-if="user && user.role === 'admin'">
              <button @click="editJob(job)" class="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                Edit
              </button>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from "vue";
import { getUser } from "../services/authService";
import jobService from "../services/jobService";

export default defineComponent({
  name: "AppJobs",
  data() {
    return {
      user: getUser(),
      jobs: [],
      loading: true,
      newJob: { title: "", company: "" }
    };
  },
  methods: {
    async loadJobs() {
      this.loading = true;
      try {
        const res = await jobService.getJobs();
        this.jobs = res.data;
      } catch (error) {
        console.error("Error loading jobs:", error.response?.data || error);
      } finally {
        this.loading = false;
      }
    },
    async addJob() {
      try {
        const res = await jobService.addJob(this.newJob);
        this.jobs.push(res.data);
        this.newJob = { title: "", company: "" };
      } catch (error) {
        console.error("Error adding job:", error.response?.data || error);
      }
    },
    async editJob(job) {
      const updatedTitle = prompt("Edit Job Title:", job.title);
      if (updatedTitle) {
        try {
          const res = await jobService.updateJob(job._id, { title: updatedTitle });
          const index = this.jobs.findIndex(j => j._id === job._id);
          this.jobs[index] = res.data;
        } catch (error) {
          console.error("Error editing job:", error.response?.data || error);
        }
      }
    },
    async deleteJob(job) {
      if (confirm(`Delete Job: ${job.title}?`)) {
        try {
          await jobService.deleteJob(job._id);
          this.jobs = this.jobs.filter(j => j._id !== job._id);
        } catch (error) {
          console.error("Error deleting job:", error.response?.data || error);
        }
      }
    }
  },
  mounted() {
    this.loadJobs();
  }
});
</script>