<template>
    <div class="dashboard p-6 min-h-screen bg-gray-100">
        <div class="max-w-4xl mx-auto bg-white p-6 rounded shadow">
            <h1 class="text-2xl font-bold mb-4">Dashboard</h1>

            <p v-if="user" class="mb-4 text-gray-700">
                Welcome, {{ user.name }}  (You are: {{ user.role }})
            </p>

            <!-- Stats Cards -->
            <div class="stats flex gap-4 mb-6">
                <div class="stat-card">
                    Total Applications: {{ applications.length }}
                </div>
                <div class="stat-card">
                    Interviews: {{ countStatus('Interview') }}
                </div>
                <div class="stat-card">
                    Offers: {{ countStatus('Offer') }}
                </div>
                <div class="stat-card">
                    Rejected: {{ countStatus('Rejected') }}
                </div>
            </div>

            <!-- Loading Spinner -->
            <LoadingSpinner v-if="loading" />

            <!-- Applications List -->
            <div v-else>
                <ApplicationCard
                    v-for="app in applications"
                    :key="app._id"
                    :application="app"
                    :is-admin="user.role==='admin'"
                    :is-company="user.role==='company'"
                    @edit="editApplication"
                />
                <p v-if="applications.length === 0" class="text-gray-500 mt-4">
                No applications found.
                </p>
            </div>
        </div>
    </div>
</template>

<script>
import { defineComponent } from 'vue';
import { getUser, fetchApplications } from '../services/authService';
import ApplicationCard from '@/components/ApplicationCard.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';

export default defineComponent({
    name: 'AppDashboard',
    components: { ApplicationCard, LoadingSpinner },
    data() {
        return {
        user: getUser(),
        applications: [],
        loading: true,
        };
    },
    methods: {
        async loadApplications() {
            this.loading = true;
            try {
                const apps = await fetchApplications();
                // Role-based filtering done in backend
                this.applications = Array.isArray(apps) ? apps : apps.applications || [];
            } catch (error) {
                console.error('Error fetching applications:', error);
                this.applications = [];
            } finally {
                this.loading = false;
            }
        },
        countStatus(status) {
            return this.applications.filter(a => a.status === status).length;
            },
            editApplication(application) {
            if (this.user.role === 'admin' || this.user.role === 'company') {
                alert(`Edit ${application.company} - ${application.position}`);
            } else {
                alert('You cannot edit applications.');
            }
        },
    },
    mounted() {
        this.loadApplications();
    },
});
</script>

<style scoped>
.dashboard {
    max-width: 900px;
    margin: auto;
}

.stats {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.stat-card {
    flex: 1;
    min-width: 150px;
    background: #f5f5f5;
    padding: 16px;
    border-radius: 8px;
    text-align: center;
    font-weight: bold;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
</style>