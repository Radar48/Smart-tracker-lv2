<template>
    <nav class="navbar">
        <router-link to="/">Dashboard</router-link>
        <router-link to="/jobs">Jobs</router-link>
        <router-link to="/add">Add Application</router-link>
        <router-link to="/analytics">Analytics</router-link>
        <router-link to="/profile">Profile</router-link>
        

        <button v-if="user" @click="logout">Logout</button>
        <router-link v-else to="/login">Logout</router-link>
    </nav>
</template>

<script>
export default {
    name: "AppNavbar",
    computed: {
        user() {
            return JSON.parse(localStorage.getItem("user"));
        },
    },
    methods: {
        logout() {
        localStorage.removeItem("user");
        this.$router.push("/login");
        },
    },
};
</script>

<style scoped>
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 20px;
    background: #1e90ff;
}

a {
    color: white;
    text-decoration: none;
    margin-right: 12px;
}

button {
    background: #ff4d4f;
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
}

button:hover {
    background: #d9363e;
}
</style>