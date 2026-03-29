<template>
  <div>
    <AppNavbar v-if="!$route.meta.hideNavbar" @logout="logout" />
    <router-view />
  </div>
</template>

<script>
import { logout } from './services/authService';
import router from './router';
import { getUser } from './services/authService';
import AppNavbar from './components/AppNavbar.vue';

export default {
  name: 'App',
  components: { AppNavbar },
  computed: {
    user() {
      return getUser();
    }
  },

  methods: {
    logout() {
      logout();
      router.push('/login');
    }
  }
}
</script>