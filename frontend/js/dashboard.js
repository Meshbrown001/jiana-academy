// ===== dashboard.js: behaviour for dashboard.html =====

const dashError = document.getElementById("dash-error");

// ---------- 1. Who is logged in? (protected: needs the token) ----------
async function loadMe() {
    try {
        // GET http://127.0.0.1:8000/api/accounts/me/  with  Authorization: Bearer <token>
        // If there is no token, or Django replies 401, apiGetAuth sends us to login.html.
        const me = await apiGetAuth("/accounts/me/");
        if (!me) return;   // we are being redirected to the login page

        document.getElementById("welcome-name").textContent = me.full_name;
        document.getElementById("welcome-number").textContent = me.username;
        document.getElementById("user-chip").textContent = me.username;
    } catch (error) {
        dashError.textContent = "Could not load your details. Is Django running?";
        console.error(error);
    }
}

// ---------- 2. The dropdown menu (pure frontend) ----------
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");

function closeMenu() {
    menu.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
});

// Clicking anywhere else, or pressing Escape, closes the menu
document.addEventListener("click", closeMenu);
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
});

// ---------- 3. Showing one panel at a time ----------
function showPanel(name) {
    document.querySelectorAll(".panel").forEach((panel) => (panel.hidden = true));
    document.getElementById("panel-" + name).hidden = false;
}

document.querySelectorAll("[data-panel]").forEach((item) => {
    item.addEventListener("click", () => {
        closeMenu();
        const name = item.dataset.panel;
        showPanel(name);
        if (name === "school") loadSchoolInfo();
        if (name === "profile") loadProfile();
    });
});

// ---------- 4. School Information ----------
async function loadSchoolInfo() {
    try {
        // Public endpoint from Step 5: no token needed
        const school = await apiGet("/school/public/");
        document.querySelectorAll("[data-school]").forEach((el) => {
            el.textContent = school[el.dataset.school] || "-";
        });
    } catch (error) {
        dashError.textContent = "Could not load the school information.";
        console.error(error);
    }
}

// ---------- 5. My Profile ----------
async function loadProfile() {
    try {
        // Protected: sends the token. GET /api/students/profile/
        const profile = await apiGetAuth("/students/profile/");
        if (!profile) return;   // being redirected to login

        document.querySelectorAll("[data-profile]").forEach((el) => {
            const key = el.dataset.profile;
            let value = profile[key];
            if (key === "date_joined" && value) {
                value = new Date(value).toLocaleDateString();   // tidy the date
            }
            el.textContent = value || "-";
        });
        document.getElementById("profile-note").textContent = "";
    } catch (error) {
        document.getElementById("profile-note").textContent =
            "Could not load your profile.";
        console.error(error);
    }
}

// ---------- 6. Logout ----------
document.getElementById("logout-btn").addEventListener("click", () => {
    // With JWT, logging out means the browser forgets its tokens.
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "login.html";
});

loadMe();