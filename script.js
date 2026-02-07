let targetX = 0, targetY = 0;
let currentX = 0, currentY = 0;

document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
});

function updateGlow() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;

    const glow = document.querySelector('.background-glow');
    if (glow) {
        glow.style.left = currentX + 'px';
        glow.style.top = currentY + 'px';
    }
    requestAnimationFrame(updateGlow);
}
updateGlow();

// Плавное появление элементов
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);


// Translations
const translations = {
    ru: {
        page_title: "GloW — Идеальные живые обои для твоего рабочего стола",
        nav_features: "Функции",
        nav_download: "Скачать",
        hero_title: "Оживи свой рабочий стол",
        hero_subtitle: "GloW — это современный плеер живых обоев с поддержкой видео, эффектов и глубокой кастомизацией. Легкий, быстрый и невероятно красивый.",
        btn_download_now: "Скачать GloW",
        feature_1_title: "Живые обои",
        feature_1_desc: "Поддержка видео в форматах MP4, WebM и AVI. Наслаждайтесь плавным воспроизведением прямо на рабочем столе.",
        feature_2_title: "Магия частиц",
        feature_2_desc: "Уникальные визуальные эффекты: матрица, падающие звезды, снег и многое другое.",
        feature_3_title: "Fluent Design",
        feature_3_desc: "Интерфейс, спроектированный с учетом гайдлайнов Microsoft. Стекло и блюр как в Windows 11.",
        feature_4_title: "Производительность",
        feature_4_desc: "Оптимизировано для минимального потребления ресурсов CPU и GPU.",
        feature_5_title: "Мультиязычность",
        feature_5_desc: "Полная поддержка более чем 10 языков, включая русский, английский, китайский, польский и французский.",
        feature_6_title: "Гибкая настройка",
        feature_6_desc: "Управляйте кэшем, выбирайте папки для обоев и настраивайте автозапуск всего в пару кликов.",
        steps_title: "Как это работает?",
        step_1_title: "Скачайте",
        step_1_desc: "Загрузите и установите GloW с нашего сайта. Это бесплатно и безопасно.",
        step_2_title: "Выберите",
        step_2_desc: "Добавьте свои любимые видео или изображения в папку wallpapers.",
        step_3_title: "Наслаждайтесь",
        step_3_desc: "Примените эффекты и наслаждайтесь обновленным видом вашего рабочего стола.",
        specs_title: "Системные требования",
        specs_min: "Минимальные",
        specs_rec: "Рекомендуемые",
        community_title: "Присоединяйтесь к сообществу",
        community_desc: "Следите за обновлениями, предлагайте идеи и делитесь своими обоями.",
        why_glow: "Почему выбирают GloW?",
        reason_1_title: "Простота",
        reason_1_desc: "Просто выберите файл, и GloW сделает все остальное.",
        reason_2_title: "Чистый код",
        reason_2_desc: "Написано на Python с использованием PyQt6.",
        footer_privacy: "Политика конфиденциальности",
        footer_rights: "Дизайн будущего, доступный сегодня.",
        nav_community: "Сообщество",
        community_btn: "Перейти в Telegram",
        nav_gallery: "Галерея",
        gallery_title: "Галерея обоев",
        gallery_subtitle: "Коллекция лучших обоев, вдохновленных природой и технологиями.",
        voting_title: "Голосование сообщества",
        voting_desc: "Какую функцию добавить следующей?",
        voting_total: "голосов"
    },
    en: {
        page_title: "GloW — Perfect Live Wallpapers for Your Desktop",
        nav_features: "Features",
        nav_download: "Download",
        hero_title: "Bring Your Desktop to Life",
        hero_subtitle: "GloW is a modern live wallpaper player with video support, effects, and deep customization. Lightweight, fast, and incredibly beautiful.",
        btn_download_now: "Download GloW",
        feature_1_title: "Live Wallpapers",
        feature_1_desc: "Support for MP4, WebM, and AVI videos. Enjoy smooth playback right on your desktop.",
        feature_2_title: "Particle Magic",
        feature_2_desc: "Unique visual effects: Matrix, falling stars, snow, and much more.",
        feature_3_title: "Fluent Design",
        feature_3_desc: "Designed with Microsoft guidelines in mind. Glass and blur effects just like in Windows 11.",
        feature_4_title: "Performance",
        feature_4_desc: "Optimized for minimal CPU and GPU resource usage.",
        feature_5_title: "Multilingual",
        feature_5_desc: "Full support for over 10 languages including Russian, English, Chinese, Polish, and French.",
        feature_6_title: "Flexible Config",
        feature_6_desc: "Manage cache, choose wallpaper folders, and configure autostart in just a few clicks.",
        steps_title: "How it works?",
        step_1_title: "Download",
        step_1_desc: "Download and install GloW from our website. It's free and safe.",
        step_2_title: "Choose",
        step_2_desc: "Add your favorite videos or images to the wallpapers folder.",
        step_3_title: "Enjoy",
        step_3_desc: "Apply effects and enjoy the refreshed look of your desktop.",
        specs_title: "System Requirements",
        specs_min: "Minimum",
        specs_rec: "Recommended",
        community_title: "Join the Community",
        community_desc: "Follow updates, suggest ideas, and share your wallpapers.",
        why_glow: "Why GloW?",
        reason_1_title: "Simplicity",
        reason_1_desc: "Just pick a file, and GloW does the rest.",
        reason_2_title: "Clean Code",
        reason_2_desc: "Written in Python using PyQt6.",
        footer_privacy: "Privacy Policy",
        footer_rights: "Future design, available today.",
        nav_community: "Community",
        community_btn: "Join Telegram",
        nav_gallery: "Gallery",
        gallery_title: "Wallpaper Gallery",
        gallery_subtitle: "A collection of the best wallpapers inspired by nature and technology.",
        voting_title: "Community Vote",
        voting_desc: "Which feature should we add next?",
        voting_total: "votes"
    },
    zh: {
        page_title: "GloW — 完美的桌面动态壁纸",
        nav_features: "功能",
        nav_download: "下载",
        hero_title: "点亮你的桌面",
        hero_subtitle: "GloW 是一个现代化的动态壁纸播放器，支持视频、特效和深度定制。轻量、快速且极其美观。",
        btn_download_now: "下载 GloW",
        feature_1_title: "动态壁纸",
        feature_1_desc: "支持 MP4、WebM 和 AVI 视频。在桌面上享受流畅的播放体验。",
        feature_2_title: "粒子魔法",
        feature_2_desc: "独特的视觉效果：黑客帝国、流星、雪花等。",
        feature_3_title: "流畅设计",
        feature_3_desc: "遵循 Microsoft 设计指南。Windows 11 风格的玻璃和模糊效果。",
        feature_4_title: "高性能",
        feature_4_desc: "针对 CPU 和 GPU 资源使用进行了优化。",
        feature_5_title: "多语言支持",
        feature_5_desc: "完全支持 10 多种语言，包括俄语、英语、中文、波兰语和法语。",
        feature_6_title: "灵活配置",
        feature_6_desc: "只需点击几下即可管理缓存、选择壁纸文件夹和配置自动启动。",
        steps_title: "如何使用？",
        step_1_title: "下载",
        step_1_desc: "从我们的网站下载并安装 GloW。免费且安全。",
        step_2_title: "选择",
        step_2_desc: "将您喜欢的视频或图像添加到壁纸文件夹。",
        step_3_title: "享受",
        step_3_desc: "应用效果，享受桌面焕然一新的外观。",
        specs_title: "系统要求",
        specs_min: "最低配置",
        specs_rec: "推荐配置",
        community_title: "加入社区",
        community_desc: "关注更新、提出建议并分享您的壁纸。",
        why_glow: "为什么选择 GloW？",
        reason_1_title: "简单易用",
        reason_1_desc: "只需选择文件，GloW 会处理剩下的事情。",
        reason_2_title: "代码整洁",
        reason_2_desc: "使用 Python 和 PyQt6 编写。",
        footer_privacy: "隐私政策",
        footer_rights: "未来的设计，今天触手可及。",
        nav_community: "社区",
        community_btn: "加入 Telegram",
        nav_gallery: "画廊",
        gallery_title: "壁纸画廊",
        gallery_subtitle: "受自然和技术启发的最佳壁纸系列。",
        voting_title: "社区投票",
        voting_desc: "下一步应该添加哪个功能？",
        voting_total: "票"
    }
};

// Language Switcher
const langSelector = document.getElementById('language-selector');

function setLanguage(lang) {
    const texts = translations[lang];
    if (!texts) return;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (texts[key]) {
            element.innerText = texts[key];
        }
    });
}

langSelector.addEventListener('change', (e) => {
    setLanguage(e.target.value);
});

// Animations
document.querySelectorAll('.feature-card, .step-card, .spec-card, .about-item, .community-card, .gallery-item, .gallery-section h2, .gallery-subtitle, .voting-container').forEach(el => {
    observer.observe(el);
});


// ============================================
// VOTING SYSTEM WITH TELEGRAM API
// ============================================

const TELEGRAM_BOT_TOKEN = '8548569403:AAH-HT3Hl7idAz259-JRl0GiuHnShFGRsc8';
const ADMIN_PASSWORD = 'Admin';

// Default poll configuration (stored in localStorage)
const DEFAULT_POLL = {
    question: 'Какую функцию добавить следующей?',
    options: [
        'Новые эффекты частиц',
        'Поддержка GIF',
        'Редактор обоев',
        'Синхронизация с музыкой'
    ],
    votes: {}
};

// Initialize poll data
function getPollData() {
    const stored = localStorage.getItem('glowPollData');
    if (stored) {
        return JSON.parse(stored);
    }
    // Initialize with default
    const data = { ...DEFAULT_POLL };
    data.options.forEach(opt => data.votes[opt] = 0);
    savePollData(data);
    return data;
}

function savePollData(data) {
    localStorage.setItem('glowPollData', JSON.stringify(data));
}

function hasUserVoted() {
    return localStorage.getItem('glowUserVoted') === 'true';
}

function setUserVoted() {
    localStorage.setItem('glowUserVoted', 'true');
}

function clearUserVoted() {
    localStorage.removeItem('glowUserVoted');
}

// Render voting options
function renderVotingOptions() {
    const container = document.getElementById('voting-options');
    if (!container) return;

    const pollData = getPollData();
    const totalVotes = Object.values(pollData.votes).reduce((a, b) => a + b, 0);
    const voted = hasUserVoted();

    container.innerHTML = '';

    pollData.options.forEach(option => {
        const count = pollData.votes[option] || 0;
        const percentage = totalVotes > 0 ? (count / totalVotes * 100) : 0;

        const optionEl = document.createElement('div');
        optionEl.className = 'vote-option' + (voted ? ' voted' : '');
        optionEl.innerHTML = `
            <div class="vote-bar" style="width: ${voted ? percentage : 0}%"></div>
            <span class="vote-text">${option}</span>
            <span class="vote-count">${voted ? count : ''}</span>
        `;

        if (!voted) {
            optionEl.addEventListener('click', () => vote(option));
        }

        container.appendChild(optionEl);
    });

    document.getElementById('total-votes').textContent = totalVotes;
}

// Vote function
async function vote(option) {
    if (hasUserVoted()) return;

    const pollData = getPollData();
    pollData.votes[option] = (pollData.votes[option] || 0) + 1;
    savePollData(pollData);
    setUserVoted();

    // Send to Telegram
    sendVoteToTelegram(option, pollData);

    // Re-render with animation
    renderVotingOptions();
}

// Send vote notification to Telegram
async function sendVoteToTelegram(option, pollData) {
    const totalVotes = Object.values(pollData.votes).reduce((a, b) => a + b, 0);

    let message = `🗳️ *Новый голос на сайте GloW!*\n\n`;
    message += `✅ *Выбрано:* ${option}\n\n`;
    message += `📊 *Текущие результаты:*\n`;

    pollData.options.forEach(opt => {
        const count = pollData.votes[opt] || 0;
        const percentage = totalVotes > 0 ? (count / totalVotes * 100).toFixed(1) : 0;
        message += `• ${opt}: ${count} (${percentage}%)\n`;
    });

    message += `\n📈 *Всего голосов:* ${totalVotes}`;

    try {
        // Try to get chat updates to find a chat ID
        const updatesResponse = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getUpdates`);
        const updatesData = await updatesResponse.json();

        if (updatesData.ok && updatesData.result.length > 0) {
            // Get the most recent chat ID
            const chatId = updatesData.result[updatesData.result.length - 1].message?.chat?.id;
            if (chatId) {
                await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        chat_id: chatId,
                        text: message,
                        parse_mode: 'Markdown'
                    })
                });
            }
        }
    } catch (error) {
        console.log('Telegram notification skipped:', error);
    }
}

// ============================================
// ADMIN PANEL
// ============================================

const adminOverlay = document.getElementById('admin-overlay');
const adminLogin = document.getElementById('admin-login');
const adminSettings = document.getElementById('admin-settings');
const adminPassword = document.getElementById('admin-password');
const adminError = document.getElementById('admin-error');
const adminSuccess = document.getElementById('admin-success');

// Listen for backslash key to open admin panel
document.addEventListener('keydown', (e) => {
    if (e.key === '\\') {
        openAdminPanel();
    }
    if (e.key === 'Escape' && adminOverlay?.classList.contains('active')) {
        closeAdminPanel();
    }
});

function openAdminPanel() {
    if (!adminOverlay) return;
    adminOverlay.classList.add('active');
    adminLogin.style.display = 'block';
    adminSettings.style.display = 'none';
    adminPassword.value = '';
    adminError.classList.remove('visible');
    adminPassword.focus();
}

function closeAdminPanel() {
    if (!adminOverlay) return;
    adminOverlay.classList.remove('active');
}

// Login button
document.getElementById('admin-login-btn')?.addEventListener('click', () => {
    if (adminPassword.value === ADMIN_PASSWORD) {
        adminLogin.style.display = 'none';
        adminSettings.style.display = 'block';
        loadAdminSettings();
    } else {
        adminError.classList.add('visible');
        adminPassword.value = '';
        adminPassword.focus();
    }
});

// Cancel button
document.getElementById('admin-cancel-btn')?.addEventListener('click', closeAdminPanel);

// Logout button
document.getElementById('admin-logout-btn')?.addEventListener('click', closeAdminPanel);

// Enter key for password
adminPassword?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('admin-login-btn').click();
    }
});

// Load current settings into admin form
function loadAdminSettings() {
    const pollData = getPollData();
    document.getElementById('poll-question').value = pollData.question;
    document.getElementById('poll-options').value = pollData.options.join('\n');
    adminSuccess.classList.remove('visible');
}

// Save settings button
document.getElementById('admin-save-btn')?.addEventListener('click', () => {
    const question = document.getElementById('poll-question').value.trim();
    const optionsText = document.getElementById('poll-options').value.trim();
    const newOptions = optionsText.split('\n').filter(o => o.trim() !== '');

    if (question && newOptions.length >= 2) {
        const pollData = getPollData();
        pollData.question = question;

        // Keep votes for options that still exist, initialize new ones
        const newVotes = {};
        newOptions.forEach(opt => {
            newVotes[opt] = pollData.votes[opt] || 0;
        });

        pollData.options = newOptions;
        pollData.votes = newVotes;

        savePollData(pollData);
        renderVotingOptions();

        adminSuccess.classList.add('visible');
        setTimeout(() => adminSuccess.classList.remove('visible'), 3000);
    }
});

// Reset votes button
document.getElementById('admin-reset-btn')?.addEventListener('click', () => {
    if (confirm('Вы уверены, что хотите сбросить все голоса?')) {
        const pollData = getPollData();
        pollData.options.forEach(opt => pollData.votes[opt] = 0);
        savePollData(pollData);
        clearUserVoted();
        renderVotingOptions();

        adminSuccess.textContent = 'Голоса сброшены!';
        adminSuccess.classList.add('visible');
        setTimeout(() => {
            adminSuccess.textContent = 'Изменения сохранены!';
            adminSuccess.classList.remove('visible');
        }, 3000);
    }
});

// Initialize voting on page load
document.addEventListener('DOMContentLoaded', renderVotingOptions);
// Also try to render immediately in case DOM is already loaded
if (document.readyState !== 'loading') {
    renderVotingOptions();
}
