// ===== login.js: behaviour for login.html =====
// NOTE: this page needs the login endpoint from Step 6 (JWT).
// Until then, Django will reply 404 and the page shows an error.

const form = document.getElementById("login-form");
const button = document.getElementById("login-btn");
const formError = document.getElementById("form-error");

// If we arrived from the register page, fill in the admission number for the student
const params = new URLSearchParams(window.location.search);
if (params.get("adm")) {
    document.getElementById("username").value = params.get("adm");
}

function clearErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll(".field input").forEach((el) => el.classList.remove("invalid"));
    formError.textContent = "";
}

function showFieldError(field, message) {
    const box = document.querySelector(`[data-error-for="${field}"]`);
    const input = document.getElementById(field);
    if (box) {
        box.textContent = message;
        if (input) input.classList.add("invalid");
    } else {
        formError.textContent = message;
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    // SimpleJWT's login view expects exactly these two keys.
    // The admission number IS the username.
    const payload = {
        username: document.getElementById("username").value.trim(),
        password: document.getElementById("password").value,
    };

    button.disabled = true;
    button.textContent = "Logging in...";

    try {
        // POST http://127.0.0.1:8000/api/accounts/login/
        const data = await apiPost("/accounts/login/", payload);

        // 200 OK: Django sends two tokens. We keep them in the browser.
        localStorage.setItem("access", data.access);
        localStorage.setItem("refresh", data.refresh);

        window.location.href = "dashboard.html";
    } catch (error) {
        if (error.status === 401) {
            // Wrong admission number or password
            formError.textContent = "Incorrect admission number or password.";
        } else if (error.status === 400) {
            // A field was left empty, e.g. {"password": ["This field may not be blank."]}
            for (const [field, messages] of Object.entries(error.data)) {
                showFieldError(field, messages.join(" "));
            }
        } else if (error.status === 404) {
            formError.textContent = "The login endpoint does not exist yet. We build it in Step 6.";
        } else {
            formError.textContent = "Could not reach the server. Is Django running?";
            console.error(error);
        }
    } finally {
        button.disabled = false;
        button.textContent = "Log in";
    }
});