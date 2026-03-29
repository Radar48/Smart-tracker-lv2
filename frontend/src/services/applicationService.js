import apiClient from "./api";

export default {
    async getApplications() {
        return apiClient.get("/applications");
    },
    async addApplication(data) {
        return apiClient.post("/applications", data);
    },
    async updateApplication(id, data) {
        return apiClient.put(`/applications/${id}`, data);
    },
    async deleteApplication(id) {
        return apiClient.delete(`/applications/${id}`);
    }
};