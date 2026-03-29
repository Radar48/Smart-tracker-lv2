import { createRouter, createWebHistory } from 'vue-router';
import AppLogin from '@/pages/AppLogin.vue';
import AppSignup from '@/pages/AppSignup.vue';
import AppAnalytics from '@/pages/AppAnalytics.vue';
import AppJobs from '@/pages/AppJobs.vue';
import AppProfile from '@/pages/AppProfile.vue';
import AppDashboard from '@/pages/AppDashboard.vue';
import AddApplication from '@/pages/AddApplication.vue';

const routes = [
    { path:'/', component:AppDashboard, meta:{requiresAuth:true} },
    { path:'/login', component:AppLogin, meta:{ hideNavbar:true }},
    { path:'/signup', component:AppSignup, meta:{ hideNavbar:true}},
    { path:'/analytics', component:AppAnalytics, meta:{requiresAuth:true} },
    { path:'/add', component:AddApplication, meta:{requiresAuth:true} },
    { path:'/jobs', component:AppJobs, meta:{requiresAuth:true} },
    { path:'/profile', component:AppProfile, meta:{requiresAuth:true} },
];

const router = createRouter({
    history:createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user'));

    if (to.meta.requiresAuth && !token) {
        // Not logged in
        next('/login');
    } else if (to.meta.roles && user && !to.meta.roles.includes(user.role)) {
        // Role not allowed
        alert('You do not have permission to access this page');
        next('/');
    } else {
        next();
    }
});

export default router;