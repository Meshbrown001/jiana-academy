// ===== register.js: behaviour for register.html =====

const form = document.getElementById("register-form");
const button = document.getElementById("register-btn");
const formError = document.getElementById("form-error");

// Remove old error messages before each attempt
function clearErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll(".field input").forEach((el) => el.classList.remove("invalid"));
    formError.textContent = "";
}

// Show one message under one input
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
    event.preventDefault();          // stop the browser reloading the page
    clearErrors();

    const password = document.getElementById("password").value;
    const confirm = document.getElementById("confirm_password").value;

    // A frontend-only check. Django never sees "confirm_password".
    if (password !== confirm) {
        showFieldError("confirm_password", "The two passwords do not match.");
        return;
    }

    // The JSON sent to Django. The keys must match the fields
    // in RegisterSerializer (accounts/serializers.py).
    const payload = {
        full_name: document.getElementById("full_name").value.trim(),
        date_of_birth: document.getElementById("date_of_birth").value,   // "YYYY-MM-DD"
        password: password,
    };

    button.disabled = true;
    button.textContent = "Registering...";

    try {
        // POST http://127.0.0.1:8000/api/accounts/register/
        const data = await apiPost("/accounts/register/", payload);

        // 201 Created: Django replied with the admission number
        document.getElementById("success-name").textContent = data.full_name;
        document.getElementById("success-number").textContent = data.admission_number;
        // Send the admission number to the login page so it is filled in already
        document.getElementById("go-login").href =
            "login.html?adm=" + encodeURIComponent(data.admission_number);
        document.getElementById("register-box").hidden = true;
        document.getElementById("success-box").hidden = false;
    } catch (error) {
        if (error.status === 400) {
            // 400 Bad Request: DRF sends errors grouped by field, e.g.
            // {"password": ["This password is too short..."], "date_of_birth": ["..."]}
            for (const [field, messages] of Object.entries(error.data)) {
                showFieldError(field, messages.join(" "));
            }
        } else {
            formError.textContent = "Could not reach the server. Is Django running?";
            console.error(error);
        }
    } finally {
        button.disabled = false;
        button.textContent = "Register";
    }
});