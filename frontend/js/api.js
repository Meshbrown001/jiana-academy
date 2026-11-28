// ===== api.js: shared helpers for talking to the Django backend =====
// Every page loads this file first. If the backend address ever changes,
// this is the only line you need to edit.

// Use the local backend during development, the live backend once deployed
const API_BASE =
    (location.hostname === "127.0.0.1" || location.hostname === "localhost")
        ? "http://127.0.0.1:8000/api"
        : "https://bjianaacademy.onrender.com/api";

// Send a GET request and return the parsed JSON.
// Throws an error if Django replies with a failure status (400, 401, 404, 500...).
async function apiGet(path) {
    const response = await fetch(API_BASE + path);
    const data = await response.json();
    if (!response.ok) {
        throw { status: response.status, data: data };
    }
    return data;
}

// Send a POST request with a JSON body and return the parsed JSON.
async function apiPost(path, body) {
    const response = await fetch(API_BASE + path, {
        method: "POST",                                   // matches @api_view(["POST"])
        headers: { "Content-Type": "application/json" },  // tells Django the body is JSON
        body: JSON.stringify(body),                       // JS object -> JSON text
    });
    const data = await response.json();
    if (!response.ok) {
        throw { status: response.status, data: data };
    }
    return data;
}

// Send a GET request WITH the logged-in student's access token.
// Use this for protected endpoints such as /accounts/me/.
// If Django replies 401 (no token, or it has expired), the student is sent to the login page.
async function apiGetAuth(path) {
    const token = localStorage.getItem("access");
    if (!token) {
        window.location.href = "login.html";
        return;
    }

    const response = await fetch(API_BASE + path, {
        headers: { "Authorization": "Bearer " + token },
    });

    if (response.status === 401) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        window.location.href = "login.html";
        return;
    }

    const data = await response.json();
    if (!response.ok) {
        throw { status: response.status, data: data };
    }
    return data;
}