// ===== landing.js: behaviour for index.html =====

// ---------- 1. Load the school's details from Django ----------
async function loadSchoolInfo() {
    const status = document.getElementById("api-status");
    try {
        // GET http://127.0.0.1:8000/api/school/public/
        const school = await apiGet("/school/public/");

        // Every element with data-field="name", "motto", etc. gets the matching value.
        // The keys here must match the "fields" list in school/serializers.py.
        document.querySelectorAll("[data-field]").forEach((el) => {
            const key = el.dataset.field;
            if (school[key]) {
                el.textContent = school[key];
            }
        });
        document.title = school.name;
        status.textContent = "";
    } catch (error) {
        console.error("Could not load school info:", error);
        status.textContent = "School details could not be loaded. Is the Django server running?";
        document.querySelectorAll('[data-field="motto"], [data-field="vision"], [data-field="about"]')
            .forEach((el) => { el.textContent = ""; });
    }
}

// ---------- 2. Hero slideshow (pure frontend, no Django) ----------
function startSlideshow() {
    const slides = document.querySelectorAll(".slide");
    const dotsBox = document.querySelector(".slide-dots");
    let current = 0;

    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.setAttribute("aria-label", "Show picture " + (i + 1));
        dot.addEventListener("click", () => show(i));
        dotsBox.appendChild(dot);
    });
    const dots = dotsBox.querySelectorAll("button");

    function show(index) {
        slides[current].classList.remove("active");
        dots[current].classList.remove("active");
        current = index;
        slides[current].classList.add("active");
        dots[current].classList.add("active");
    }

    show(0);
    setInterval(() => show((current + 1) % slides.length), 5000);
}

loadSchoolInfo();
startSlideshow();