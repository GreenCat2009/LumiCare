const wrapper = document.querySelector(".wrapper");
const registerLink = document.querySelector(".register_link");
const loginLink = document.querySelector(".login_link");
const popupTriggers = document.querySelectorAll(".btnLogin-popup, .nav .login .nav_link");
const signupTrigger = document.querySelector(".btnSignup-popup");
const startBtn = document.querySelector(".start_btn");
const closeBtn = document.querySelector(".close_btn");
const menuBtn = document.querySelector(".menu");
const themeBtn = document.querySelector(".theme i");

themeBtn.addEventListener("click", () => {
    const isDarkMode = document.body.classList.toggle("dark_mode");
    themeBtn.classList.toggle("bx-sun", isDarkMode);
    themeBtn.classList.toggle("bx-moon", !isDarkMode);
});


function showToast(text, timeout = 2500) {
    const t = document.createElement("div");
    t.className = "lumi-toast";
    t.textContent = text;
    Object.assign(t.style, {
        position: "fixed",
        bottom: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(0,0,0,0.8)",
        color: "#fff",
        padding: "10px 16px",
        borderRadius: "12px",
        zIndex: 99999,
        fontSize: "14px",
        pointerEvents: "none"
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), timeout);
}

function openPopup(asSignup = false) {
    if (!wrapper) return;
    wrapper.classList.add("active-popup");
    document.body.classList.add("popup-open");
    if (asSignup) wrapper.classList.add("active");
    else wrapper.classList.remove("active");
}
function closePopup() {
    if (!wrapper) return;
    wrapper.classList.remove("active-popup", "active");
    document.body.classList.remove("popup-open");
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePopup();
});

if (closeBtn) closeBtn.addEventListener("click", closePopup);


if (popupTriggers && popupTriggers.length) {
    popupTriggers.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            openPopup(false);
        });
    });
}

if (signupTrigger) {
    signupTrigger.addEventListener("click", (e) => {
        e.preventDefault();
        openPopup(true);
    });
}

// تبديل بين login / register
if (registerLink) registerLink.addEventListener("click", (e) => {
    e.preventDefault();
    wrapper && wrapper.classList.add("active");
});
if (loginLink) loginLink.addEventListener("click", (e) => {
    e.preventDefault();
    wrapper && wrapper.classList.remove("active");
});


if (startBtn) {
    startBtn.addEventListener("click", (e) => {
        e.preventDefault();
        startApp();
    });
}

function startApp() {

    const loggedIn = localStorage.getItem("lumi_loggedIn");
    if (loggedIn === "true") {
        window.location.href = "Lumi_home.html";
    } else {
        openPopup(false);
    }
}

// دالة مساعدة تضبط حالة الدخول وتعيد التوجيه
function setDemoLoggedInAndRedirect() {
    try {
        localStorage.setItem("lumi_loggedIn", "true");
    } catch (err) {

        console.warn("localStorage not available:", err);
    }
    showToast("تم تسجيل الدخول — جاري الانتقال ...");

    window.location.href = "Lumi_home.html";
}

// منع أخطاء لو الـ menu غير موجود
if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        document.body.classList.toggle("sidebar-hidden");
    });
}

// === معالجة نموذج التسجيل (Demo) ===
const signupForm = document.getElementById("signupForm");
if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = signupForm.querySelector("button[type='submit']") || null;
        if (btn) btn.disabled = true;

        const email = (document.getElementById("signupEmail") || {}).value || "";
        const username = (document.getElementById("signupUsername") || {}).value || "";
        const password = (document.getElementById("signupPassword") || {}).value || "";

        // تحقق بسيط للـ demo
        if (!email || !password) {
            showToast("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
            if (btn) btn.disabled = false;
            return;
        }

        // هنا نعتبر التسجيل ناجحًا (demo)
        try {
            localStorage.setItem("lumi_username", username || "");
        } catch (err) { }

        setDemoLoggedInAndRedirect();
    });
}

// === معالجة نموذج الدخول (Demo) ===
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const btn = loginForm.querySelector("button[type='submit']") || null;
        if (btn) btn.disabled = true;

        const email = (document.getElementById("loginEmail") || {}).value || "";
        const password = (document.getElementById("loginPassword") || {}).value || "";

        if (!email || !password) {
            showToast("من فضلك أدخل البريد الإلكتروني وكلمة المرور");
            if (btn) btn.disabled = false;
            return;
        }

        setDemoLoggedInAndRedirect();
    });
}





