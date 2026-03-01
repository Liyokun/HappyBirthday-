/* =================================================================
   BIRTHDAY ASSISTANT ENGINE - THIEN HA VERSION
   ================================================================= */

const ASSISTANT_SCRIPTS = [
    "Chúc mừng sinh nhật bạn nhé! 🎂",
    "Chào mừng bạn đến với cuốn Album kỷ niệm dành riêng cho Thiên Hà.",
    "Bạn hãy thử kéo xuống dưới để xem lại những khoảnh khắc đáng nhớ này...",
    "Và đừng quên nhấn nút ở cuối trang để chính thức bước vào buổi tiệc tối nay nhé! ✨"
];

let currentStep = 0;
let isTyping = false;
let typeInterval;
const typeSpeed = 50;

// Tạo HTML cho nhân vật khi file JS được load
function initAssistant() {
    const html = `
    <div id="tut-overlay">
        <div id="tut-card" class="heavy-glass-panel" onclick="handleAssistantClick()">
            <div id="tut-avatar-container">
                <img src="thienha.png" id="tut-avatar" alt="Assistant">
            </div>
            <div id="tut-content">
                <div id="tut-text"></div>
                <div id="tut-tip">Nhấp để tiếp tục...</div>
            </div>
        </div>
    </div>
    <style>
        #tut-overlay {
            position: fixed; inset: 0; background: rgba(0,0,0,0.7);
            display: none; justify-content: center; align-items: center;
            z-index: 9999; backdrop-filter: blur(8px);
        }
        .heavy-glass-panel {
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(25px); -webkit-backdrop-filter: blur(25px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 20px; padding: 25px; width: 85%; max-width: 400px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5); text-align: center;
        }
        #tut-avatar-container {
            width: 100px; height: 100px; margin: -70px auto 15px;
            border-radius: 50%; border: 3px solid #fff; overflow: hidden;
            background: #222; box-shadow: 0 10px 20px rgba(0,0,0,0.3);
        }
        #tut-avatar { width: 100%; height: 100%; object-fit: cover; }
        #tut-text { 
            font-size: 18px; line-height: 1.6; color: #fff; min-height: 60px;
            font-family: 'Quicksand', sans-serif; font-weight: 600;
        }
        #tut-tip { font-size: 12px; color: rgba(255,255,255,0.5); margin-top: 15px; opacity: 0; }
        #tut-cursor { display: inline-block; width: 8px; height: 18px; background: #fff; margin-left: 5px; animation: blink 0.8s infinite; }
        @keyframes blink { 50% { opacity: 0; } }
    </style>
    `;
    document.body.insertAdjacentHTML('beforeend', html);
}

window.showAssistant = function() {
    document.getElementById('tut-overlay').style.display = 'flex';
    startTyping(ASSISTANT_SCRIPTS[currentStep]);
}

function startTyping(text) {
    isTyping = true;
    const textContainer = document.getElementById('tut-text');
    const tip = document.getElementById('tut-tip');
    textContainer.innerHTML = '';
    tip.style.opacity = 0;
    let i = 0;
    clearInterval(typeInterval);

    typeInterval = setInterval(() => {
        if (i < text.length) {
            textContainer.innerHTML = text.substring(0, i + 1) + '<span id="tut-cursor"></span>';
            i++;
        } else {
            clearInterval(typeInterval);
            isTyping = false;
            tip.style.opacity = 1;
        }
    }, typeSpeed);
}

window.handleAssistantClick = function() {
    if (isTyping) {
        clearInterval(typeInterval);
        document.getElementById('tut-text').innerHTML = ASSISTANT_SCRIPTS[currentStep] + '<span id="tut-cursor"></span>';
        document.getElementById('tut-tip').style.opacity = 1;
        isTyping = false;
        return;
    }
    currentStep++;
    if (currentStep < ASSISTANT_SCRIPTS.length) {
        startTyping(ASSISTANT_SCRIPTS[currentStep]);
    } else {
        document.getElementById('tut-overlay').style.opacity = '0';
        setTimeout(() => { 
            document.getElementById('tut-overlay').style.display = 'none';
            // Cho phép cuộn trang sau khi hướng dẫn xong
            document.body.style.overflowY = 'auto'; 
        }, 500);
    }
}

initAssistant();
