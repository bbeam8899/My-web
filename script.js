// --- JAVASCRIPT: Real-time Clock, System Status, and Overlay ---

const timeDisplay = document.getElementById('real-time');
const welcomeOverlay = document.getElementById('welcome-overlay');
const systemLoadBar = document.getElementById('system-load-bar');
const systemLoadText = document.getElementById('system-load-text');

// ข้อมูลสถานะจำลอง
const statusMessages = [
    "INITIATING DATA FLOW...",
    "CORE SYSTEMS STABILIZED.",
    "NETWORK ONLINE. TARGET ACQUIRED.",
    "SCANNING FOR INCOMING DATA.",
    "ALL MODULES GREEN."
];

let loadValue = 0;
let messageIndex = 0;

/**
 * อัพเดทเวลา Real-time
 */
function updateClock() {
    const now = new Date();
    // UTC+7 (Bangkok Time)
    const options = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: false, 
        timeZone: 'Asia/Bangkok'
    };
    const realTime = now.toLocaleTimeString('th-TH', options);
    
    if (timeDisplay) {
        timeDisplay.textContent = realTime;
    }
}

/**
 * จำลองการโหลดระบบและเปลี่ยนข้อความสถานะ
 */
function updateSystemStatus() {
    // 1. เพิ่มค่าโหลด
    loadValue = (loadValue + 1) % 100;
    
    // 2. อัพเดท Progress Bar
    if (systemLoadBar) {
        systemLoadBar.style.width = `${loadValue}%`;
    }
    
    // 3. อัพเดทข้อความสถานะทุก 20%
    if (loadValue % 20 === 0) {
        messageIndex = (messageIndex + 1) % statusMessages.length;
        if (systemLoadText) {
            systemLoadText.textContent = `${statusMessages[messageIndex]} (${loadValue}%)`;
        }
    }
}


// --- เริ่มระบบเมื่อ DOM โหลดเสร็จ ---
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. เริ่ม Clock และ Status Update
    updateClock(); 
    updateSystemStatus();
    setInterval(updateClock, 1000); // อัพเดท Clock ทุก 1 วินาที
    setInterval(updateSystemStatus, 200); // อัพเดท Progress Bar เร็วขึ้น (200ms)

    // 2. ซ่อน Overlay
    if (welcomeOverlay) {
        setTimeout(() => {
            welcomeOverlay.style.opacity = '0';
            welcomeOverlay.style.visibility = 'hidden';
        }, 2000);
    }
});