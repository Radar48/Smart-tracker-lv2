// frontend/src/services/authService.js

const API_URL = "http://localhost:5000/api/auth";
const APP_URL = "http://localhost:5000/api/applications";
const JOB_URL = "http://localhost:5000/api/jobs";
const USER_URL = "http://localhost:5000/api/users";

// -------------------- AUTH --------------------
export async function signup(userData) {
    const res = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    return res.json();
}

export async function login(userData) {
    const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
}

export function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}

export function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}

// -------------------- APPLICATIONS --------------------
export async function fetchApplications() {
    const res = await fetch(APP_URL, {
        headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    });
    return res.json();
}

export async function addApplication(app) {
    const res = await fetch(APP_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(app)
    });
    return res.json();
}

export async function updateApplication(id, status) {
    const res = await fetch(`${APP_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify({ status })
    });
    return res.json();
}

export async function deleteApplication(id) {
    const res = await fetch(`${APP_URL}/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    });
    return res.json();
}

// -------------------- JOBS --------------------
export async function fetchJobs() {
    const res = await fetch(JOB_URL, {
        headers: { 'Authorization': 'Bearer ' + localStorage.getItem('token') }
    });
    return res.json();
}

// -------------------- USER PROFILE --------------------
export async function updateProfile(profileData) {
    const res = await fetch(`${USER_URL}/profile`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify(profileData)
    });
    return res.json();
}

