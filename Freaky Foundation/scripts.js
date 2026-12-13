// ===== FREAKY FOUNDATION - MAIN JAVASCRIPT =====
// Password Configuration
const PASSWORDS = {
    first: 'FF-pass-367',
    normal: 'FF-ABC-3667',
    ceo: '0123456789001@'
};

let currentUserLevel = null;
let musicPlaying = false;
let sidebarOpen = false;

// ===== REMEMBER LOGIN =====
window.addEventListener('load', function() {
    const rememberLogin = localStorage.getItem('rememberLogin');
    const savedPassword = localStorage.getItem('savedPassword');
    
    if (rememberLogin && savedPassword) {
        document.getElementById('rememberLogin').checked = true;
        document.getElementById('password').value = savedPassword;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
});

// ===== TOGGLE PASSWORD VISIBILITY =====
function togglePasswordVisibility(inputId) {
    const input = document.getElementById(inputId);
    const icon = document.getElementById(inputId === 'password' ? 'passwordToggleIcon' : 'memberPasswordToggleIcon');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.textContent = '🙈';
    } else {
        input.type = 'password';
        icon.textContent = '👁️';
    }
}

// ===== LOGIN LOGIC =====
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('password').value;
    const rememberLogin = document.getElementById('rememberLogin').checked;
    const errorMsg = document.getElementById('errorMsg');

    if (password === PASSWORDS.first) {
        if (rememberLogin) {
            localStorage.setItem('rememberLogin', 'true');
            localStorage.setItem('savedPassword', password);
        } else {
            localStorage.removeItem('rememberLogin');
            localStorage.removeItem('savedPassword');
        }

        document.getElementById('loginScreen').classList.add('hidden');
        document.getElementById('memberSelection').classList.remove('hidden');
        errorMsg.textContent = '';
    } else {
        errorMsg.textContent = '❌ Mật khẩu không chính xác. Vui lòng thử lại.';
        document.getElementById('password').value = '';
    }
});

// ===== MEMBER SELECTION =====
document.querySelectorAll('.btn-member-select').forEach(button => {
    button.addEventListener('click', function() {
        const level = this.dataset.level;
        document.getElementById('memberSelection').classList.add('hidden');
        document.getElementById('memberPasswordScreen').classList.remove('hidden');
        
        if (level === 'normal') {
            document.getElementById('memberTitle').textContent = 'Thành viên bình thường';
            document.getElementById('memberSubtitle').textContent = '📋 Cấp độ: Thành viên';
            document.getElementById('memberLevelInfo').textContent = 'Bạn sẽ có quyền truy cập các chức năng cơ bản.';
            currentUserLevel = 'normal';
        } else if (level === 'ceo') {
            document.getElementById('memberTitle').textContent = 'CEO';
            document.getElementById('memberSubtitle').textContent = '👑 Cấp độ: Quản trị viên tối cao';
            document.getElementById('memberLevelInfo').textContent = 'Bạn sẽ có quyền truy cập toàn bộ chức năng hệ thống.';
            currentUserLevel = 'ceo';
        }
    });
});

// ===== MEMBER PASSWORD VERIFICATION =====
document.getElementById('memberPasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const password = document.getElementById('memberPassword').value;
    const errorMsg = document.getElementById('memberErrorMsg');

    let correctPassword = '';
    if (currentUserLevel === 'normal') {
        correctPassword = PASSWORDS.normal;
    } else if (currentUserLevel === 'ceo') {
        correctPassword = PASSWORDS.ceo;
    }

    if (password === correctPassword) {
        document.getElementById('memberPasswordScreen').classList.add('hidden');
        
        if (currentUserLevel === 'normal') {
            document.getElementById('normalDashboard').classList.remove('hidden');
            showHome();
        } else if (currentUserLevel === 'ceo') {
            document.getElementById('ceoDashboard').classList.remove('hidden');
            showHome();
        }
        errorMsg.textContent = '';
    } else {
        errorMsg.textContent = '❌ Mật khẩu không chính xác. Vui lòng thử lại.';
        document.getElementById('memberPassword').value = '';
    }
});

// ===== NAVIGATION FUNCTIONS =====
function goBackToFirstLogin() {
    document.getElementById('memberSelection').classList.add('hidden');
    document.getElementById('loginScreen').classList.remove('hidden');
    document.getElementById('password').value = '';
    document.getElementById('errorMsg').textContent = '';
}

function goBackToSelection() {
    document.getElementById('memberPasswordScreen').classList.add('hidden');
    document.getElementById('memberSelection').classList.remove('hidden');
    document.getElementById('memberPassword').value = '';
    document.getElementById('memberErrorMsg').textContent = '';
    currentUserLevel = null;
}

function logout() {
    document.getElementById('normalDashboard').classList.add('hidden');
    document.getElementById('ceoDashboard').classList.add('hidden');
    document.getElementById('memberSelection').classList.add('hidden');
    document.getElementById('memberPasswordScreen').classList.add('hidden');
    
    document.getElementById('loginScreen').classList.remove('hidden');
    
    document.getElementById('password').value = '';
    document.getElementById('memberPassword').value = '';
    document.getElementById('errorMsg').textContent = '';
    document.getElementById('memberErrorMsg').textContent = '';
    
    currentUserLevel = null;
    
    closeAllModals();
    closeSidebar();
}

// ===== SIDEBAR FUNCTIONS =====
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar') || document.getElementById('sidebarCeo');
    if (sidebar) {
        sidebar.classList.toggle('active');
        sidebarOpen = !sidebarOpen;
    }
}

function toggleSidebarMobile() {
    if (window.innerWidth <= 768) {
        toggleSidebar();
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar') || document.getElementById('sidebarCeo');
    if (sidebar) {
        sidebar.classList.remove('active');
        sidebarOpen = false;
    }
}

// ===== CONTENT NAVIGATION =====
function showHome() {
    const homeContent = document.getElementById('homeContent') || document.getElementById('homeContentCeo');
    if (homeContent) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        homeContent.classList.add('active');
    }
    updateSidebarActive('home');
    closeAllModals();
}

function updateSidebarActive(page) {
    document.querySelectorAll('.sidebar-item').forEach(item => {
        item.classList.remove('active');
    });
}

// ===== MODAL FUNCTIONS =====
function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.classList.add('hidden');
    });
}

function closeModal() {
    closeAllModals();
}

// ===== WANTED LIST =====
function showWantedList() {
    closeAllModals();
    const modal = document.getElementById('wantedModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('wanted');
}

function showWantedDetail() {
    document.getElementById('wantedModal').classList.add('hidden');
    document.getElementById('wantedDetailModal').classList.remove('hidden');
}

function closeWantedDetail() {
    document.getElementById('wantedDetailModal').classList.add('hidden');
    document.getElementById('wantedModal').classList.remove('hidden');
}

function captureWanted() {
    alert('🎯 Nhiệm vụ được ghi nhận! Freaky Bao An đang được theo dõi.\n\nChúc mừng! Bạn đã ghi nhận đối tượng truy nã.');
    showWantedList();
}

// ===== MEMBERS =====
function showMembers() {
    closeAllModals();
    const modal = document.getElementById('membersModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('members');
}

// ===== VIDEO FUNCTIONS =====
function showVideo() {
    closeAllModals();
    const modal = document.getElementById('videoModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('video');
}

function loadVideo() {
    const url = document.getElementById('youtubeUrl')?.value.trim();
    if (!url) {
        alert('⚠️ Vui lòng nhập URL video');
        return;
    }

    const videoPlayer = document.getElementById('videoPlayer');
    
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
        window.open(url, '_blank');
        alert('📹 Video YouTube sẽ mở trong cửa sổ mới');
    } else {
        videoPlayer.src = url;
        videoPlayer.play();
    }
    
    if (document.getElementById('youtubeUrl')) {
        document.getElementById('youtubeUrl').value = '';
    }
}

function loadLocalVideo(event) {
    const file = event.target.files[0];
    if (!file) return;

    const videoPlayer = document.getElementById('videoPlayer');
    const url = URL.createObjectURL(file);
    videoPlayer.src = url;
    videoPlayer.play();
}

function loadPresetVideo(url) {
    const videoPlayer = document.getElementById('videoPlayer');
    videoPlayer.src = url;
    videoPlayer.play();
}

// ===== FREAKY FUNCTIONS =====
function showFreaky() {
    closeAllModals();
    const modal = document.getElementById('freakyModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('freaky');
}

// ===== WEBSITES FUNCTIONS =====
function openWebsites() {
    closeAllModals();
    const modal = document.getElementById('websitesModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('websites');
}

// ===== VERITY FUNCTIONS =====
function showVerity() {
    closeAllModals();
    const modal = document.getElementById('verityModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('verity');
}

// ===== ADMIN FUNCTIONS (CEO ONLY) =====
function showAdmin() {
    if (currentUserLevel !== 'ceo') {
        alert('❌ Chỉ CEO mới có thể truy cập chức năng Admin!');
        return;
    }
    closeAllModals();
    const modal = document.getElementById('adminModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('admin');
}

function applyAdminTheme(theme) {
    stopAllEffects();
    
    const body = document.body;
    
    switch(theme) {
        case 'disco':
            body.classList.add('disco-mode');
            createDiscoEffect();
            alert('🕺 Chế độ Disco kích hoạt!');
            break;
        case 'rain':
            createRainEffect();
            alert('🌧️ Hiệu ứng mưa kích hoạt!');
            break;
        case 'rainbow':
            body.style.background = 'linear-gradient(90deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff, #4b0082, #9400d3)';
            body.style.backgroundSize = '200% 200%';
            body.style.animation = 'rainbow-shift 3s ease infinite';
            alert('🌈 Chế độ Rainbow kích hoạt!');
            break;
        case 'chocolate':
            body.style.background = 'linear-gradient(135deg, #8b4513, #cd853f, #daa520)';
            alert('🍫 Chế độ Chocolate kích hoạt!');
            break;
        case 'imagerain':
            createImageRainEffect();
            alert('🖼️ Hiệu ứng mưa ảnh Freaky kích hoạt!');
            break;
        case 'reset':
            const savedTheme = localStorage.getItem('theme') || 'light';
            applyTheme(savedTheme);
            alert('🔄 Đặt lại chế độ mặc định!');
            break;
    }
}

function createDiscoEffect() {
    const style = document.createElement('style');
    style.id = 'disco-style';
    style.textContent = `
        @keyframes disco-colors {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
        body.disco-mode {
            animation: disco-colors 2s linear infinite !important;
        }
    `;
    document.head.appendChild(style);
}

function createRainEffect() {
    if (document.getElementById('rain-effect')) return;
    
    const rainContainer = document.createElement('div');
    rainContainer.id = 'rain-effect';
    rainContainer.className = 'rain-effect';
    document.body.appendChild(rainContainer);
    
    for (let i = 0; i < 100; i++) {
        const drop = document.createElement('div');
        drop.className = 'rain-drop';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDelay = Math.random() * 2 + 's';
        drop.style.animationDuration = (2 + Math.random()) + 's';
        rainContainer.appendChild(drop);
    }
}

function createImageRainEffect() {
    if (document.getElementById('image-rain-effect')) return;
    
    const rainContainer = document.createElement('div');
    rainContainer.id = 'image-rain-effect';
    rainContainer.className = 'rain-effect';
    document.body.appendChild(rainContainer);
    
    for (let i = 0; i < 30; i++) {
        const drop = document.createElement('div');
        drop.className = 'image-rain-drop';
        drop.style.backgroundImage = 'url("Freaky Bao An 2.PNG")';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.animationDelay = Math.random() * 3 + 's';
        rainContainer.appendChild(drop);
    }
}

function stopAllEffects() {
    document.body.classList.remove('disco-mode');
    const discoStyle = document.getElementById('disco-style');
    if (discoStyle) discoStyle.remove();
    document.body.style.animation = '';
    document.body.style.background = '';
    
    const rainEffect = document.getElementById('rain-effect');
    const imageRainEffect = document.getElementById('image-rain-effect');
    
    if (rainEffect) rainEffect.remove();
    if (imageRainEffect) imageRainEffect.remove();
    
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
}

const styleKeyframes = document.createElement('style');
styleKeyframes.textContent = `
    @keyframes rainbow-shift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    
    @keyframes rainFall {
        0% {
            transform: translateY(-10vh) rotateZ(0deg);
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotateZ(360deg);
            opacity: 0;
        }
    }
    
    .rain-drop {
        position: fixed;
        width: 2px;
        height: 10px;
        background: linear-gradient(to bottom, transparent, #667eea);
        animation: rainFall 2s linear infinite;
        pointer-events: none;
        z-index: 999;
    }
    
    .image-rain-drop {
        position: fixed;
        width: 80px;
        height: 80px;
        background-size: cover;
        background-position: center;
        animation: rainFall 3s linear infinite;
        pointer-events: none;
        z-index: 999;
        opacity: 0.8;
        border-radius: 5px;
    }
    
    .rain-effect {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 999;
    }
`;
document.head.appendChild(styleKeyframes);

// ===== CEO EXCLUSIVE FUNCTIONS =====
function showStats() {
    if (currentUserLevel !== 'ceo') {
        alert('❌ Chỉ CEO mới có quyền truy cập thống kê!');
        return;
    }
    closeAllModals();
    const modal = document.getElementById('statsModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('stats');
}

function showSettings() {
    if (currentUserLevel !== 'ceo') {
        alert('❌ Chỉ CEO mới có quyền truy cập cấu hình!');
        return;
    }
    closeAllModals();
    const modal = document.getElementById('settingsModal');
    if (modal) modal.classList.remove('hidden');
    updateSidebarActive('settings');
}

// ===== THEME FUNCTIONS =====
function toggleTheme() {
    const body = document.body;
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'light') {
        applyTheme('dark');
    } else if (currentTheme === 'dark') {
        applyTheme('aero');
    } else {
        applyTheme('light');
    }
}

function applyTheme(theme) {
    const body = document.body;
    
    body.classList.remove('dark-mode', 'aero-theme', 'neon-theme', 'forest-theme', 'ocean-theme');
    
    if (theme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon('☀️');
    } else if (theme === 'aero') {
        body.classList.add('aero-theme');
        updateThemeIcon('🌙');
    } else if (theme === 'neon') {
        body.classList.add('neon-theme');
        updateThemeIcon('🌙');
    } else if (theme === 'forest') {
        body.classList.add('forest-theme');
        updateThemeIcon('🌙');
    } else if (theme === 'ocean') {
        body.classList.add('ocean-theme');
        updateThemeIcon('🌙');
    } else {
        updateThemeIcon('🌙');
    }
    
    localStorage.setItem('theme', theme);
    
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.value = theme;
    }
}

function changeTheme(theme) {
    applyTheme(theme);
}

function updateThemeIcon(icon) {
    const themeButton = document.querySelector('.btn-theme-toggle');
    if (themeButton) {
        themeButton.textContent = icon;
    }
}

// ===== MUSIC CONTROLS =====
function toggleThemeMusic(theme = 'theme1') {
    const audioId = theme === 'theme2' ? 'themeMusic2' : 'themeMusic';
    const buttonId = theme === 'theme2' ? 'musicButtonText2' : 'musicButtonText';
    
    const audio = document.getElementById(audioId);
    const button = document.getElementById(buttonId);
    
    if (!audio || !button) {
        console.log('Audio or button element not found:', audioId, buttonId);
        return;
    }
    
    if (theme === 'theme1' && musicPlaying === 'theme2') {
        const audio2 = document.getElementById('themeMusic2');
        if (audio2) audio2.pause();
        const btn2 = document.getElementById('musicButtonText2');
        if (btn2) btn2.textContent = '▶️ BẬT NHẠC';
    } else if (theme === 'theme2' && musicPlaying === 'theme1') {
        const audio1 = document.getElementById('themeMusic');
        if (audio1) audio1.pause();
        const btn1 = document.getElementById('musicButtonText');
        if (btn1) btn1.textContent = '▶️ BẬT NHẠC';
    }
    
    if (musicPlaying === theme) {
        audio.pause();
        button.textContent = '▶️ BẬT NHẠC';
        musicPlaying = false;
    } else {
        audio.play().catch(err => {
            console.log('Không thể phát nhạc:', err);
            alert('⚠️ Không thể phát nhạc. Đảm bảo file tồn tại.');
        });
        button.textContent = '⏸️ TẮT NHẠC';
        musicPlaying = theme;
    }
}

function setMusicVolume(value, theme = 'theme1') {
    const audioId = theme === 'theme2' ? 'themeMusic2' : 'themeMusic';
    const percentId = theme === 'theme2' ? 'volumePercent2' : 'volumePercent';
    
    const audio = document.getElementById(audioId);
    if (!audio) return;
    
    audio.volume = value / 100;
    const percentDisplay = document.getElementById(percentId);
    if (percentDisplay) {
        percentDisplay.textContent = value + '%';
    }
}

// ===== FONT SIZE & CUSTOMIZATION =====
let currentFontSize = 100;
let currentFont = 'default';
let currentBorderRadius = 'medium';
let reduceMotionEnabled = false;

function changeFontSize(direction) {
    if (direction === 'small' && currentFontSize > 70) {
        currentFontSize -= 10;
    } else if (direction === 'large' && currentFontSize < 150) {
        currentFontSize += 10;
    }
    
    document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + 'px';
    const display = document.getElementById('fontSizeDisplay');
    if (display) display.textContent = currentFontSize + '%';
    localStorage.setItem('fontSize', currentFontSize);
}

function changeFont(font) {
    currentFont = font;
    let fontFamily = 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif';
    
    switch(font) {
        case 'georgia':
            fontFamily = 'Georgia, serif';
            break;
        case 'monospace':
            fontFamily = 'Courier New, monospace';
            break;
        case 'courier':
            fontFamily = 'Courier New, Courier, monospace';
            break;
        case 'arial':
            fontFamily = 'Arial, sans-serif';
            break;
    }
    
    document.body.style.fontFamily = fontFamily;
    localStorage.setItem('font', font);
}

function changeBorderRadius(size) {
    let radiusValue = '8px';
    currentBorderRadius = size;
    
    switch(size) {
        case 'small':
            radiusValue = '2px';
            break;
        case 'medium':
            radiusValue = '8px';
            break;
        case 'large':
            radiusValue = '16px';
            break;
    }
    
    document.documentElement.style.setProperty('--border-radius', radiusValue);
    localStorage.setItem('borderRadius', size);
}

function toggleReduceMotion() {
    const checkbox = document.getElementById('reduceMotion');
    if (!checkbox) return;
    
    reduceMotionEnabled = checkbox.checked;
    
    if (reduceMotionEnabled) {
        document.body.style.animation = 'none';
        document.documentElement.style.setProperty('--transition', 'none');
    } else {
        document.documentElement.style.setProperty('--transition', 'all 0.3s ease');
    }
    
    localStorage.setItem('reduceMotion', reduceMotionEnabled);
}

function toggleTransitions() {
    const checkbox = document.getElementById('enableTransitions');
    if (!checkbox) return;
    
    const enableTransitions = checkbox.checked;
    if (!enableTransitions) {
        document.documentElement.style.setProperty('--transition', 'none');
    } else {
        document.documentElement.style.setProperty('--transition', 'all 0.3s ease');
    }
}

function saveSettings() {
    alert('✅ Tất cả cấu hình đã được lưu thành công!');
}

function loadSavedSettings() {
    const savedFontSize = localStorage.getItem('fontSize');
    if (savedFontSize) {
        currentFontSize = parseInt(savedFontSize);
        document.documentElement.style.fontSize = (currentFontSize / 100) * 16 + 'px';
        const display = document.getElementById('fontSizeDisplay');
        if (display) display.textContent = currentFontSize + '%';
    }
    
    const savedFont = localStorage.getItem('font');
    if (savedFont) {
        changeFont(savedFont);
    }
    
    const savedRadius = localStorage.getItem('borderRadius');
    if (savedRadius) {
        changeBorderRadius(savedRadius);
    }
    
    const savedReduceMotion = localStorage.getItem('reduceMotion') === 'true';
    if (savedReduceMotion) {
        const checkbox = document.getElementById('reduceMotion');
        if (checkbox) {
            checkbox.checked = true;
            toggleReduceMotion();
        }
    }
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeAllModals();
    }
});

// ===== MODAL CLICK OUTSIDE TO CLOSE =====
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === this) {
                closeAllModals();
            }
        });
    });
});

// ===== SIDEBAR AUTO CLOSE ON MOBILE =====
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const sidebar = document.getElementById('sidebar') || document.getElementById('sidebarCeo');
        if (sidebar) {
            sidebar.classList.remove('active');
        }
    }
});

// ===== PREVENT MOBILE ZOOM ON INPUT FOCUS =====
if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    document.addEventListener('touchend', function(event) {
        if (event.target.tagName === 'BUTTON' || event.target.tagName === 'A') {
            event.target.click();
        }
    }, false);
}

// ===== ANIMATION ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    loadSavedSettings();
    
    const cards = document.querySelectorAll('.action-card');
    cards.forEach((card, index) => {
        card.style.animation = `slideUp ${0.4 + index * 0.1}s ease`;
    });

    console.log('✅ Freaky Foundation - Hệ thống đã khởi động');
    console.log('🔒 Mật khẩu cấp 1: FF-pass-367');
    console.log('👤 Mật khẩu Thành viên: FF-ABC-3667');
    console.log('👑 Mật khẩu CEO: 0123456789001@');
});

// ===== FF 27 - FREAKY CUP GAME SYSTEM =====

// Teams Configuration
const FREAKY_CUP_TEAMS = [
    { id: 1, name: 'FFU - Freaky Foundation', flag: '🔥', strength: 95, group: 'A' },
    { id: 2, name: 'Real Madrid', flag: '👑', strength: 92, group: 'A' },
    { id: 3, name: 'Barcelona', flag: '🔵', strength: 91, group: 'A' },
    { id: 4, name: 'Bayern Munich', flag: '⚪', strength: 90, group: 'A' },
    { id: 5, name: 'Liverpool FC', flag: '🔴', strength: 89, group: 'B' },
    { id: 6, name: 'Manchester City', flag: '💙', strength: 88, group: 'B' },
    { id: 7, name: 'PSG', flag: '🇫🇷', strength: 87, group: 'B' },
    { id: 8, name: 'Juventus', flag: '⚫', strength: 86, group: 'B' }
];

// Game State
let freakyCupState = {
    teams: FREAKY_CUP_TEAMS,
    standings: {},
    currentMatch: null,
    gameView: '2D',
    playerMode: null,
    tournamentStarted: false,
    groupMatches: [],
    knockoutRound: null
};

// Initialize Game
function initializeFreakyCup() {
    freakyCupState.standings = {};
    FREAKY_CUP_TEAMS.forEach(team => {
        freakyCupState.standings[team.id] = {
            teamId: team.id,
            teamName: team.name,
            played: 0,
            won: 0,
            drawn: 0,
            lost: 0,
            goalsFor: 0,
            goalsAgainst: 0,
            points: 0,
            group: team.group
        };
    });
}

// Show Freaky Cup Main Menu
function showFreakyCup() {
    closeAllModals();
    initializeFreakyCup();
    const modal = document.getElementById('freakyCupModal');
    if (modal) {
        modal.classList.remove('hidden');
    }
    updateSidebarActive('freakycup');
}

// Start Tournament
function startFreakyCupTournament() {
    const mainModal = document.getElementById('freakyCupModal');
    const tournamentModal = document.getElementById('freakyCupTournamentModal');
    
    if (mainModal) mainModal.classList.add('hidden');
    if (tournamentModal) tournamentModal.classList.remove('hidden');
    
    freakyCupState.tournamentStarted = true;
    renderGroupStandings();
}

// Render Group Standings
function renderGroupStandings() {
    const groupA = FREAKY_CUP_TEAMS.filter(t => t.group === 'A');
    const groupB = FREAKY_CUP_TEAMS.filter(t => t.group === 'B');
    
    const groupADiv = document.getElementById('groupA');
    const groupBDiv = document.getElementById('groupB');
    
    if (groupADiv) {
        groupADiv.innerHTML = renderStandingTable(groupA);
    }
    if (groupBDiv) {
        groupBDiv.innerHTML = renderStandingTable(groupB);
    }
}

// Render Standing Table
function renderStandingTable(teams) {
    const sorted = [...teams].sort((a, b) => {
        const aStanding = freakyCupState.standings[a.id];
        const bStanding = freakyCupState.standings[b.id];
        if (aStanding.points !== bStanding.points) {
            return bStanding.points - aStanding.points;
        }
        return (bStanding.goalsFor - bStanding.goalsAgainst) - (aStanding.goalsFor - aStanding.goalsAgainst);
    });
    
    return `
        <div style="width: 100%; overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                <thead>
                    <tr style="background: rgba(0,51,204,0.1); border-bottom: 2px solid var(--secondary-color);">
                        <th style="padding: 10px; text-align: left;">Đội</th>
                        <th style="padding: 10px; text-align: center;">T</th>
                        <th style="padding: 10px; text-align: center;">W</th>
                        <th style="padding: 10px; text-align: center;">D</th>
                        <th style="padding: 10px; text-align: center;">L</th>
                        <th style="padding: 10px; text-align: center;">GF</th>
                        <th style="padding: 10px; text-align: center;">GA</th>
                        <th style="padding: 10px; text-align: center;">GD</th>
                        <th style="padding: 10px; text-align: center;">Pts</th>
                    </tr>
                </thead>
                <tbody>
                    ${sorted.map((team, idx) => {
                        const standing = freakyCupState.standings[team.id];
                        const gd = standing.goalsFor - standing.goalsAgainst;
                        return `
                            <tr style="border-bottom: 1px solid var(--border-color); ${idx === 0 || idx === 1 ? 'background: rgba(0,255,0,0.05);' : ''}">
                                <td style="padding: 10px; font-weight: 600;">${idx + 1}. ${team.flag} ${team.name}</td>
                                <td style="padding: 10px; text-align: center;">${standing.played}</td>
                                <td style="padding: 10px; text-align: center; color: green;">${standing.won}</td>
                                <td style="padding: 10px; text-align: center;">${standing.drawn}</td>
                                <td style="padding: 10px; text-align: center; color: red;">${standing.lost}</td>
                                <td style="padding: 10px; text-align: center;">${standing.goalsFor}</td>
                                <td style="padding: 10px; text-align: center;">${standing.goalsAgainst}</td>
                                <td style="padding: 10px; text-align: center; font-weight: 600;">${gd > 0 ? '+' : ''}${gd}</td>
                                <td style="padding: 10px; text-align: center; font-weight: 700; color: var(--primary-color);">${standing.points}</td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        </div>
        <p style="margin-top: 15px; font-size: 12px; color: var(--text-secondary);">🟢 Đội xanh = Đã qua vòng</p>
    `;
}

// Start Team Match
function startTeamMatch(teamName) {
    const team1 = FREAKY_CUP_TEAMS.find(t => t.name === teamName);
    if (!team1) return;
    
    const opponents = FREAKY_CUP_TEAMS.filter(t => t.group === team1.group && t.id !== team1.id);
    const team2 = opponents[Math.floor(Math.random() * opponents.length)];
    
    if (!team2) return;
    
    startMatchSimulation(team1, team2);
}

// Start Match Simulation
function startMatchSimulation(team1, team2) {
    closeAllModals();
    
    freakyCupState.currentMatch = {
        team1: team1,
        team2: team2,
        team1Goals: 0,
        team2Goals: 0,
        matchTime: 0,
        events: [],
        status: 'playing'
    };
    
    const modal = document.getElementById('matchSimulationModal');
    if (modal) modal.classList.remove('hidden');
    
    renderMatchHeader();
    simulateLiveMatch();
}

function renderMatchHeader() {
    const match = freakyCupState.currentMatch;
    if (!match) return;
    
    const team1Info = document.getElementById('team1Info');
    const team2Info = document.getElementById('team2Info');
    
    if (team1Info) {
        team1Info.innerHTML = `
            <div class="team-info-content">
                <div class="team-info-flag">${match.team1.flag}</div>
                <div class="team-info-name">${match.team1.name}</div>
            </div>
        `;
    }
    
    if (team2Info) {
        team2Info.innerHTML = `
            <div class="team-info-content">
                <div class="team-info-flag">${match.team2.flag}</div>
                <div class="team-info-name">${match.team2.name}</div>
            </div>
        `;
    }
    
    updateMatchScore();
}

function updateMatchScore() {
    const match = freakyCupState.currentMatch;
    if (!match) return;
    
    const scoreDisplay = document.getElementById('matchScore');
    const timeDisplay = document.getElementById('matchTime');
    
    if (scoreDisplay) {
        scoreDisplay.textContent = `${match.team1Goals} - ${match.team2Goals}`;
    }
    if (timeDisplay) {
        timeDisplay.textContent = `${match.matchTime}'`;
    }
}

function simulateLiveMatch() {
    const match = freakyCupState.currentMatch;
    if (!match) return;
    
    const eventsList = document.getElementById('matchEventsList');
    if (!eventsList) return;
    
    let minute = 0;
    const matchInterval = setInterval(() => {
        minute++;
        match.matchTime = minute;
        updateMatchScore();
        
        // Generate random event
        if (Math.random() < 0.15) {
            if (Math.random() < 0.5) {
                match.team1Goals++;
                addMatchEvent(`🥅 ${match.team1.name} GHI BÀN!`, eventsList);
            } else {
                match.team2Goals++;
                addMatchEvent(`🥅 ${match.team2.name} GHI BÀN!`, eventsList);
            }
        } else if (Math.random() < 0.3) {
            const team = Math.random() < 0.5 ? match.team1.name : match.team2.name;
            addMatchEvent(`🎯 Cơ hội của ${team}`, eventsList);
        } else if (Math.random() < 0.4) {
            const team = Math.random() < 0.5 ? match.team1.name : match.team2.name;
            addMatchEvent(`⚽ ${team} kiểm soát bóng`, eventsList);
        } else if (Math.random() < 0.5) {
            const team = Math.random() < 0.5 ? match.team1.name : match.team2.name;
            addMatchEvent(`🟡 Thẻ vàng cho ${team}`, eventsList);
        }
        
        if (minute >= 90) {
            clearInterval(matchInterval);
            finishMatch(match);
        }
    }, 1000);
}

function addMatchEvent(eventText, container) {
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.textContent = eventText;
    eventItem.style.animation = 'slideUp 0.4s ease';
    container.appendChild(eventItem);
    container.scrollTop = container.scrollHeight;
}

function pauseMatchSimulation() {
    alert('⏸ Trận đấu tạm dừng');
}

function resumeMatchSimulation() {
    alert('▶ Tiếp tục trận đấu');
}

function skipMatchTime() {
    const match = freakyCupState.currentMatch;
    if (match && match.matchTime < 90) {
        match.matchTime = Math.min(match.matchTime + 10, 90);
        updateMatchScore();
    }
}

function finishMatch(match) {
    const result = match.team1Goals > match.team2Goals ? 1 : (match.team2Goals > match.team1Goals ? 2 : 0);
    
    // Update standings
    updateStandings(match.team1.id, match.team2.id, match.team1Goals, match.team2Goals, result);
    
    alert(`
⚽ KẾT QUẢ TRẬN ĐẤU
━━━━━━━━━━━━━━━━━━━━━
${match.team1.flag} ${match.team1.name}: ${match.team1Goals}
${match.team2.flag} ${match.team2.name}: ${match.team2Goals}
━━━━━━━━━━━━━━━━━━━━━
${result === 1 ? `🏆 ${match.team1.name} chiến thắng!` : (result === 2 ? `🏆 ${match.team2.name} chiến thắng!` : '🤝 Trận đấu hòa!')}
    `);
    
    closeAllModals();
    showFreakyCup();
}

function updateStandings(team1Id, team2Id, team1Goals, team2Goals, result) {
    const s1 = freakyCupState.standings[team1Id];
    const s2 = freakyCupState.standings[team2Id];
    
    if (!s1 || !s2) return;
    
    s1.played++;
    s2.played++;
    s1.goalsFor += team1Goals;
    s1.goalsAgainst += team2Goals;
    s2.goalsFor += team2Goals;
    s2.goalsAgainst += team1Goals;
    
    if (result === 1) {
        s1.won++;
        s1.points += 3;
        s2.lost++;
    } else if (result === 2) {
        s2.won++;
        s2.points += 3;
        s1.lost++;
    } else {
        s1.drawn++;
        s2.drawn++;
        s1.points += 1;
        s2.points += 1;
    }
}

// Start Group Matches
function startGroupMatches() {
    const confirmed = confirm('⚽ Bắt đầu mô phỏng Bảng Đấu? (Tất cả các trận trong 2 bảng sẽ được mô phỏng)');
    if (!confirmed) return;
    
    alert('🏆 Bảng Đấu sẽ bắt đầu mô phỏng tất cả các trận đấu...');
    simulateGroupStage();
    
    alert('✅ Bảng Đấu hoàn tất!\n\nChuyển sang tab "⚔️ Vòng Loại" để tiếp tục');
}

// Simulate Knockout
function simulateKnockout() {
    const topA = getTopTeamsFromGroup('A', 2);
    const topB = getTopTeamsFromGroup('B', 2);
    
    if (topA.length < 2 || topB.length < 2) {
        alert('⚠️ Vui lòng hoàn tất Bảng Đấu trước');
        return;
    }
    
    simulateKnockoutStage(topA, topB);
    alert('✅ Vòng Loại đã được mô phỏng!\n\nChuyển sang tab "🥈 Bán Kết" để xem kết quả');
}

// Simulate Semifinal
function simulateSemifinal() {
    if (!freakyCupState.finalTeam1 || !freakyCupState.finalTeam2) {
        alert('⚠️ Vui lòng hoàn tất Vòng Loại trước');
        return;
    }
    
    simulateSemifinalStage();
    alert('✅ Bán Kết đã được mô phỏng!\n\nChuyển sang tab "👑 Chung Kết" để xem chung kết');
}

// Simulate Final
function simulateFinal() {
    if (!freakyCupState.champion) {
        alert('⚠️ Vui lòng hoàn tất Bán Kết trước');
        return;
    }
    
    alert(`🏆 CHAMPION: ${freakyCupState.champion.flag} ${freakyCupState.champion.name}`);
}

// Show Tournament Stage
function showTournamentStage(stage) {
    const stages = ['groups', 'knockout', 'semifinal', 'final'];
    
    stages.forEach(s => {
        const el = document.getElementById(s + 'Stage');
        if (el) {
            if (s === stage) {
                el.classList.remove('hidden');
            } else {
                el.classList.add('hidden');
            }
        }
    });
    
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach((tab, idx) => {
        tab.classList.remove('active');
        if (stages[idx] === stage) {
            tab.classList.add('active');
        }
    });
}

// Simulate Full Tournament
function simulateFullTournament() {
    alert('🏆 Bắt đầu mô phỏng nguyên giải đấu...');
    
    // Simulate Group Stage
    console.log('📊 Mô phỏng Bảng Đấu...');
    simulateGroupStage();
    
    // Get qualified teams
    const topA = getTopTeamsFromGroup('A', 2);
    const topB = getTopTeamsFromGroup('B', 2);
    
    console.log('⚔️ Mô phỏng Vòng Loại...');
    simulateKnockoutStage(topA, topB);
    
    console.log('🥈 Mô phỏng Bán Kết...');
    simulateSemifinalStage();
    
    console.log('👑 Mô phỏng Chung Kết...');
    simulateFinalStage();
    
    alert('✅ Mô phỏng nguyên giải đấu hoàn tất!');
}

// Simulate Group Stage
function simulateGroupStage() {
    const groupA = FREAKY_CUP_TEAMS.filter(t => t.group === 'A');
    const groupB = FREAKY_CUP_TEAMS.filter(t => t.group === 'B');
    
    // Simulate all matches in group A
    for (let i = 0; i < groupA.length; i++) {
        for (let j = i + 1; j < groupA.length; j++) {
            const team1 = groupA[i];
            const team2 = groupA[j];
            const result = generateMatchResult(team1, team2);
            updateStandings(team1.id, team2.id, result.team1Goals, result.team2Goals, result.winner);
        }
    }
    
    // Simulate all matches in group B
    for (let i = 0; i < groupB.length; i++) {
        for (let j = i + 1; j < groupB.length; j++) {
            const team1 = groupB[i];
            const team2 = groupB[j];
            const result = generateMatchResult(team1, team2);
            updateStandings(team1.id, team2.id, result.team1Goals, result.team2Goals, result.winner);
        }
    }
    
    renderGroupStandings();
}

// Get top teams from group
function getTopTeamsFromGroup(group, count) {
    const groupTeams = FREAKY_CUP_TEAMS.filter(t => t.group === group);
    return groupTeams.sort((a, b) => {
        const aStanding = freakyCupState.standings[a.id];
        const bStanding = freakyCupState.standings[b.id];
        if (aStanding.points !== bStanding.points) {
            return bStanding.points - aStanding.points;
        }
        return (bStanding.goalsFor - bStanding.goalsAgainst) - (aStanding.goalsFor - aStanding.goalsAgainst);
    }).slice(0, count);
}

// Simulate Knockout Stage
function simulateKnockoutStage(topA, topB) {
    const knockoutMatches = [
        { team1: topA[0], team2: topB[1], round: 'QF1' },
        { team1: topB[0], team2: topA[1], round: 'QF2' },
        { team1: topA[0], team2: topB[0], round: 'QF3' },
        { team1: topA[1], team2: topB[1], round: 'QF4' }
    ];
    
    freakyCupState.knockoutWinners = [];
    knockoutMatches.forEach(match => {
        const result = generateMatchResult(match.team1, match.team2);
        const winner = result.winner === 1 ? match.team1 : match.team2;
        freakyCupState.knockoutWinners.push(winner);
    });
    
    renderKnockoutBracket(knockoutMatches);
}

// Simulate Semifinal Stage
function simulateSemifinalStage() {
    if (!freakyCupState.knockoutWinners || freakyCupState.knockoutWinners.length < 4) {
        console.log('⚠️ Không đủ đội cho bán kết');
        return;
    }
    
    const semifinal1 = generateMatchResult(freakyCupState.knockoutWinners[0], freakyCupState.knockoutWinners[1]);
    const semifinal2 = generateMatchResult(freakyCupState.knockoutWinners[2], freakyCupState.knockoutWinners[3]);
    
    freakyCupState.finalTeam1 = semifinal1.winner === 1 ? freakyCupState.knockoutWinners[0] : freakyCupState.knockoutWinners[1];
    freakyCupState.finalTeam2 = semifinal2.winner === 1 ? freakyCupState.knockoutWinners[2] : freakyCupState.knockoutWinners[3];
    
    renderSemifinal();
}

// Simulate Final Stage
function simulateFinalStage() {
    if (!freakyCupState.finalTeam1 || !freakyCupState.finalTeam2) {
        console.log('⚠️ Không đủ đội cho chung kết');
        return;
    }
    
    const finalResult = generateMatchResult(freakyCupState.finalTeam1, freakyCupState.finalTeam2);
    const champion = finalResult.winner === 1 ? freakyCupState.finalTeam1 : freakyCupState.finalTeam2;
    
    freakyCupState.champion = champion;
    renderFinal(champion, finalResult);
}

// Render Knockout Bracket
function renderKnockoutBracket(matches) {
    const bracket = document.getElementById('knockoutBracket');
    if (!bracket) return;
    
    bracket.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px;">
            ${matches.map(m => `
                <div style="background: var(--bg-secondary); padding: 20px; border-radius: 8px; border-left: 5px solid var(--secondary-color);">
                    <h4 style="color: var(--primary-color); margin-bottom: 15px; font-size: 14px;">${m.round} - Vòng Loại Trực Tiếp</h4>
                    <div style="display: flex; align-items: center; justify-content: space-between;">
                        <div style="text-align: center;">
                            <div style="font-size: 24px;">${m.team1.flag}</div>
                            <div style="font-size: 12px; font-weight: 700; margin-top: 8px;">${m.team1.name}</div>
                        </div>
                        <div style="font-size: 20px; font-weight: 700; color: var(--text-secondary);">VS</div>
                        <div style="text-align: center;">
                            <div style="font-size: 24px;">${m.team2.flag}</div>
                            <div style="font-size: 12px; font-weight: 700; margin-top: 8px;">${m.team2.name}</div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// Render Semifinal
function renderSemifinal() {
    const semifinalDiv = document.getElementById('semifinalMatches');
    if (!semifinalDiv || !freakyCupState.finalTeam1 || !freakyCupState.finalTeam2) return;
    
    semifinalDiv.innerHTML = `
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 25px;">
            <div style="background: white; padding: 25px; border-radius: 12px; border: 2px solid var(--secondary-color);">
                <h4 style="color: var(--primary-color); margin-bottom: 20px; font-size: 16px;">SF1 - Bán Kết</h4>
                <div style="display: flex; align-items: center; justify-content: space-around;">
                    <div style="text-align: center;">
                        <div style="font-size: 40px; margin-bottom: 10px;">🔥</div>
                        <div style="font-size: 14px; font-weight: 700;">${freakyCupState.finalTeam1.name}</div>
                    </div>
                    <div style="font-size: 18px; font-weight: 700; color: var(--text-secondary);">VS</div>
                    <div style="text-align: center;">
                        <div style="font-size: 40px; margin-bottom: 10px;">👑</div>
                        <div style="font-size: 14px; font-weight: 700;">${freakyCupState.finalTeam2.name}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Render Final
function renderFinal(champion, result) {
    const finalDiv = document.getElementById('finalMatch');
    if (!finalDiv) return;
    
    finalDiv.innerHTML = `
        <div style="background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%); color: white; padding: 40px; border-radius: 12px; text-align: center; margin-bottom: 25px;">
            <h3 style="font-size: 28px; margin-bottom: 25px;">⭐ CHUNG KẾT - FINAL ⭐</h3>
            <div style="display: grid; grid-template-columns: 1fr auto 1fr; gap: 30px; align-items: center; margin-bottom: 20px;">
                <div>
                    <div style="font-size: 60px; margin-bottom: 15px;">${freakyCupState.finalTeam1.flag}</div>
                    <h4 style="font-size: 24px;">${freakyCupState.finalTeam1.name}</h4>
                    <p style="font-size: 14px; opacity: 0.9; margin-top: 8px;">Strength: ${freakyCupState.finalTeam1.strength}/100</p>
                    <p style="font-size: 18px; font-weight: 700; margin-top: 15px;">${result.team1Goals}</p>
                </div>
                <div style="font-size: 32px; opacity: 0.8;">VS</div>
                <div>
                    <div style="font-size: 60px; margin-bottom: 15px;">${freakyCupState.finalTeam2.flag}</div>
                    <h4 style="font-size: 24px;">${freakyCupState.finalTeam2.name}</h4>
                    <p style="font-size: 14px; opacity: 0.9; margin-top: 8px;">Strength: ${freakyCupState.finalTeam2.strength}/100</p>
                    <p style="font-size: 18px; font-weight: 700; margin-top: 15px;">${result.team2Goals}</p>
                </div>
            </div>
            <div style="background: rgba(0,0,0,0.2); padding: 20px; border-radius: 8px; margin-top: 20px;">
                <h2 style="font-size: 28px; margin-bottom: 15px;">🏆 CHAMPION 🏆</h2>
                <p style="font-size: 20px; font-weight: 700;">${champion.flag} ${champion.name}</p>
                <p style="font-size: 14px; opacity: 0.9; margin-top: 10px;">Giải vô địch Freaky Cup 2026!</p>
            </div>
        </div>
    `;
}

// Toggle 2D/3D View
function toggleGameView2D3D() {
    freakyCupState.gameView = freakyCupState.gameView === '2D' ? '3D' : '2D';
    const viewMode = document.getElementById('gameViewMode');
    if (viewMode) viewMode.textContent = freakyCupState.gameView;
    alert(`🎮 Đã chuyển sang chế độ ${freakyCupState.gameView}`);
}

// View Leaderboard
function viewLeaderboard() {
    const leaderboard = `
📊 BẢNG XẾP HẠNG FREAKY CUP
━━━━━━━━━━━━━━━━━━━━━━━━━━
🥇 FFU - Freaky Foundation (95)
🥈 Real Madrid (92)
🥉 Barcelona (91)
4️⃣ Bayern Munich (90)
5️⃣ Liverpool FC (89)
6️⃣ Manchester City (88)
7️⃣ PSG (87)
8️⃣ Juventus (86)
    `;
    alert(leaderboard);
}

// View Game Stats
function viewGameStats() {
    let totalMatches = 0;
    let totalGoals = 0;
    
    for (const teamId in freakyCupState.standings) {
        const standing = freakyCupState.standings[teamId];
        totalMatches += standing.played;
        totalGoals += standing.goalsFor;
    }
    
    alert(`
📈 THỐNG KÊ GAME FREAKY CUP
━━━━━━━━━━━━━━━━━━━━━━━━━
⚽ Tổng trận đấu: ${Math.floor(totalMatches / 2)}
🥅 Tổng bàn thắng: ${totalGoals}
👥 Số đội tham gia: ${FREAKY_CUP_TEAMS.length}
🏆 Trạng thái: ${freakyCupState.tournamentStarted ? 'Đang diễn hành' : 'Chưa bắt đầu'}
    `);
}

// Customize Team
function customizeTeam() {
    alert(`
🛠️ TÙY CHỈNH ĐỘI FREAKY CUP
━━━━━━━━━━━━━━━━━━━━━━━━━
Chế độ tùy chỉnh sẽ sớm ra mắt!
Bạn có thể thay đổi:
  • Tên đội
  • Logo/Biểu tượng
  • Stat của từng cầu thủ
  • Đội hình
    `);
}

// Start Play As Player
function startPlayAsPlayer() {
    closeAllModals();
    const modal = document.getElementById('playerModeModal');
    if (modal) modal.classList.remove('hidden');
}

// Update Player Stats Display
function updatePlayerStats() {
    const speedSlider = document.querySelector('input[type="range"]:first-of-type');
    if (speedSlider) {
        document.getElementById('speedValue').textContent = speedSlider.value;
    }
}

// Start Player Mode
function startPlayerMode() {
    const playerName = document.getElementById('playerName')?.value;
    const playerNation = document.getElementById('playerNation')?.value;
    const playerPosition = document.getElementById('playerPosition')?.value;
    
    if (!playerName) {
        alert('⚠️ Vui lòng nhập tên cầu thủ!');
        return;
    }
    
    freakyCupState.playerMode = {
        name: playerName,
        nation: playerNation,
        position: playerPosition
    };
    
    alert(`
✅ Cầu thủ của bạn đã sẵn sàng!
━━━━━━━━━━━━━━━━━━━━━
👤 ${playerName}
🌍 ${playerNation}
⚽ ${playerPosition}
━━━━━━━━━━━━━━━━━━━━━
Bạn sẽ đá với đội FFU - Freaky Foundation!
    `);
    
    closeAllModals();
}

// Player Controls
function movePlayerUp() {
    alert('⬆️ Duy chuyển lên');
}

function movePlayerDown() {
    alert('⬇️ Duy chuyển xuống');
}

function movePlayerLeft() {
    alert('⬅️ Duy chuyển trái');
}

function movePlayerRight() {
    alert('➡️ Duy chuyển phải');
}

function playerShoot() {
    const random = Math.random();
    if (random > 0.3) {
        alert('⚽ GÓL!!! BÀN THẮNG!!!');
    } else {
        alert('❌ Sút bóng nhưng không vào...');
    }
}

function playerPass() {
    alert('🎪 Chuyền bóng thành công');
}

// Sidebar Tab Click Handler
document.addEventListener('DOMContentLoaded', function() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const stage = this.dataset.stage;
            if (stage) {
                showTournamentStage(stage);
            }
        });
    });
});

console.log('✅ FF 27 - Freaky Cup đã được tải thành công!');
