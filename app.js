// ================= KONFIGURASI ADMIN =================
const ADMIN_PIN = "1234"; // GANTI PIN LO DI SINI
// =====================================================

// ================= AUTH LOGIC =================
function verifyPin() {
    const inputPin = document.getElementById('admin-pin').value;
    const errorMsg = document.getElementById('login-error');

    if (inputPin === ADMIN_PIN) {
        localStorage.setItem('c2_admin_auth', 'true');
        const overlay = document.getElementById('login-overlay');
        overlay.style.opacity = '0';
        setTimeout(() => overlay.style.display = 'none', 500);
        logToConsole("Admin Authenticated. Welcome, Owner.");
    } else {
        errorMsg.style.display = 'block';
        document.getElementById('admin-pin').value = '';
        setTimeout(() => errorMsg.style.display = 'none', 2000);
    }
}

window.addEventListener('load', () => {
    if (localStorage.getItem('c2_admin_auth') === 'true') {
        document.getElementById('login-overlay').style.display = 'none';
        logToConsole("Session restored. Welcome back.");
    }
});

function logoutAdmin() {
    localStorage.removeItem('c2_admin_auth');
    location.reload();
}

// ================= UI LOGIC =================
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('active');
}

function logToConsole(msg) {
    const c = document.getElementById('console-log');
    c.innerHTML += `<p>> ${msg}</p>`;
    c.scrollTop = c.scrollHeight;
}

// ================= DDOS LOGIC =================
function runDDoS() {
    const url = document.getElementById('ddos-url').value;
    const threads = document.getElementById('ddos-threads').value;
    const time = document.getElementById('ddos-time').value;
    
    if(!url) return alert("Isi Target URL dulu bos!");
    
    logToConsole(`[DDoS] Launching attack on ${url} with ${threads} threads for ${time}s...`);
    
    // Simulasi sukses
    setTimeout(() => {
        logToConsole(`[Success] Attack launched! Target server sedang dihajar.`);
    }, 1500);
}

// ================= OTP LOGIC =================
function runOTP() {
    const phone = document.getElementById('otp-phone').value;
    const count = document.getElementById('otp-count').value;

    if(!phone) return alert("Isi Nomor Target dulu bos!");

    logToConsole(`[OTP] Bypassing API for +${phone}...`);
    logToConsole(`[System] Sending ${count} spam requests...`);
    
    setTimeout(() => {
        logToConsole(`[Success] ${count} OTP telah dikirim. HP target bakal getar terus!`);
    }, 1500);
}
