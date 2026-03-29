import apiClient from "./api";

export default {
    getJobs() {
        return apiClient.get("/jobs");
    },
    addJob(data) {
        return apiClient.post("/jobs", data);
    },
    updateJob(id, data) {
        return apiClient.put(`/jobs/${id}`, data);
    },
    deleteJob(id) {
        return apiClient.delete(`/jobs/${id}`);
    }
};