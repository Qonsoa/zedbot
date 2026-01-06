(function() {
    'use strict';

    // ==================== CONFIGURATION ====================
    const CONFIG = {
        API_ENDPOINT: './clinics.json',
        GROQ_API_URL: 'https://api.groq.com/openai/v1/chat/completions',
        MODEL: 'llama-3.1-8b-instant',
        GROQ_API_KEY: process.env.GROQ_API_KEY
    };

    // ==================== GET CLINIC ID ====================
    const currentScript = document.currentScript || document.querySelector('script[data-clinic-id]');
    const CLINIC_ID = currentScript ? currentScript.getAttribute('data-clinic-id') : null;

    if (!CLINIC_ID) {
        console.error('❌ Dental Widget Error: Missing data-clinic-id attribute');
        return;
    }

    // ==================== GENERATE RANDOM 6-DIGIT ID ====================
    const WIDGET_ID = Math.floor(100000 + Math.random() * 900000);
    const UNIQUE_ID = `${CLINIC_ID}_${WIDGET_ID}`;

    // ==================== INJECT STYLES (Dynamic Colors Only) ====================
    function injectStyles(theme) {
        const styleId = `dental-widget-styles-${UNIQUE_ID}`;
        if (document.getElementById(styleId)) return;

        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `
            /* ===== Base Styles ===== */
            .chat-widget-${UNIQUE_ID} {
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 10000;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Segoe UI', Helvetica, Arial, sans-serif;
            }

            .chat-icon-${UNIQUE_ID} {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 4px 20px rgba(30, 58, 138, 0.3);
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: pulse-${UNIQUE_ID} 2s infinite;
                border: 3px solid white;
                outline: 2px solid ${theme.secondary}33;
            }

            .chat-icon-${UNIQUE_ID}.no-animation {
                animation: none;
            }

            .chat-icon-${UNIQUE_ID}:hover {
                transform: scale(1.15);
                box-shadow: 0 6px 25px rgba(30, 58, 138, 0.4);
            }

            .chat-icon-${UNIQUE_ID} svg {
                width: 30px;
                height: 30px;
                filter: drop-shadow(0 2px 3px rgba(0,0,0,0.2));
            }

            @keyframes pulse-${UNIQUE_ID} {
                0% { box-shadow: 0 0 0 0 ${theme.secondary}66; }
                70% { box-shadow: 0 0 0 15px ${theme.secondary}00; }
                100% { box-shadow: 0 0 0 0 ${theme.secondary}00; }
            }

            .chat-container-${UNIQUE_ID} {
                position: absolute;
                bottom: 80px;
                right: 0;
                width: 380px;
                height: 600px;
                background: white;
                border-radius: 24px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
                display: flex;
                flex-direction: column;
                overflow: hidden;
                border: 1px solid rgba(191, 219, 254, 0.5);
                opacity: 0;
                transform: translateY(20px) scale(0.95);
                transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                pointer-events: none;
                backdrop-filter: blur(10px);
                background: rgba(255, 255, 255, 0.98);
            }

            .chat-container-${UNIQUE_ID}.open {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: all;
            }

            .chat-header-${UNIQUE_ID} {
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                color: white;
                padding: 20px 24px 12px;
                display: flex;
                flex-direction: column;
                gap: 12px;
                position: relative;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            }

            .clinic-info-${UNIQUE_ID} {
                display: flex;
                align-items: center;
                gap: 16px;
            }

            .clinic-logo-${UNIQUE_ID} {
                font-size: 34px;
                background: linear-gradient(180deg, #FFFFFF 0%, #BFDBFE 100%);
                color: ${theme.primary};
                width: 52px;
                height: 52px;
                border-radius: 14px;
                display: flex;
                align-items: center;
                justify-content: center;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.3);
            }

            .clinic-logo-${UNIQUE_ID} img {
                width: 44px;
                height: 44px;
            }

            .clinic-info-${UNIQUE_ID} h3 {
                margin: 0;
                font-size: 18px;
                font-weight: 700;
                line-height: 1.2;
                text-shadow: 0 1px 2px rgba(0,0,0,0.1);
                flex: 1;
            }

.close-btn-${UNIQUE_ID} {
    position: absolute;
    top: 18px;
    right: 18px;

    background: none;
    border: none;

    color: white;
    font-size: 24px;
    cursor: pointer;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 0;
    margin: 0;

    z-index: 10;
    transition: transform 0.3s;
}

.close-btn-${UNIQUE_ID}:hover {
    transform: rotate(90deg);
}


            .chat-messages-${UNIQUE_ID} {
                flex: 1;
                padding: 24px;
                overflow-y: auto;
                background: linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%);
                display: flex;
                flex-direction: column;
                gap: 16px;
                scroll-behavior: smooth;
                position: relative;
            }

            .welcome-text-${UNIQUE_ID} {
                text-align: center;
                padding: 30px 20px;
                color: #4B5563;
                font-size: 16px;
                line-height: 1.6;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                height: 100%;
            }

            .welcome-text-${UNIQUE_ID} strong {
                color: ${theme.primary};
                font-size: 20px;
                margin-bottom: 10px;
                display: block;
            }

            .welcome-text-${UNIQUE_ID}.hidden {
                display: none;
            }

            .message-${UNIQUE_ID} {
                max-width: 82%;
                padding: 16px 20px;
                border-radius: 20px;
                line-height: 1.5;
                word-wrap: break-word;
                animation: slideIn-${UNIQUE_ID} 0.4s cubic-bezier(0.18, 0.89, 0.32, 1.28);
                position: relative;
            }

            @keyframes slideIn-${UNIQUE_ID} {
                from { 
                    opacity: 0; 
                    transform: translateY(20px) scale(0.95); 
                }
                to { 
                    opacity: 1; 
                    transform: translateY(0) scale(1); 
                }
            }

            .bot-message-${UNIQUE_ID} {
                align-self: flex-start;
                background: linear-gradient(180deg, #FFFFFF 0%, #E5E7EB 100%);
                border: 1px solid #D1D5DB;
                border-bottom-left-radius: 6px;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
                border-left: 4px solid ${theme.secondary};
                color: #1F2937;
            }

            .user-message-${UNIQUE_ID} {
                align-self: flex-end;
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                color: white;
                border-bottom-right-radius: 6px;
                box-shadow: 0 4px 15px rgba(30, 58, 138, 0.2);
                border-right: 4px solid rgba(255, 255, 255, 0.3);
            }

            .message-content-${UNIQUE_ID} {
                font-size: 15px;
                line-height: 1.6;
                word-wrap: break-word;
                overflow-wrap: break-word;
                color: #1F2937;
            }

            .user-message-${UNIQUE_ID} .message-content-${UNIQUE_ID} {
                color: white;
            }

            .typing-message-${UNIQUE_ID} {
                background: linear-gradient(180deg, #FFFFFF 0%, #E5E7EB 100%);
                border: 1px solid #D1D5DB;
                border-left: 4px solid ${theme.secondary};
                padding: 16px 20px;
                min-height: 60px;
                display: flex;
                align-items: center;
            }

            .typing-indicator-${UNIQUE_ID} {
                display: flex;
                justify-content: flex-start;
                gap: 6px;
                padding: 0;
                margin: 0;
                background: none;
                box-shadow: none;
                border: none;
                width: auto;
            }

            .typing-dot-${UNIQUE_ID} {
                width: 10px;
                height: 10px;
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                border-radius: 50%;
                animation: typing-${UNIQUE_ID} 1.4s infinite;
                box-shadow: 0 2px 4px rgba(30, 58, 138, 0.3);
            }

            .typing-dot-${UNIQUE_ID}:nth-child(2) { animation-delay: 0.2s; }
            .typing-dot-${UNIQUE_ID}:nth-child(3) { animation-delay: 0.4s; }

            @keyframes typing-${UNIQUE_ID} {
                0%, 60%, 100% { transform: translateY(0); }
                30% { transform: translateY(-10px); }
            }

            .message-content-${UNIQUE_ID} .phone-link,
            .message-content-${UNIQUE_ID} .address-link {
                display: inline-block;
                word-break: break-word;
                white-space: normal;
                margin: 4px 2px;
                text-decoration: none;
                font-weight: 600;
                padding: 8px 16px;
                border-radius: 10px;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                font-size: 14px;
                border: 2px solid transparent;
            }

            .message-content-${UNIQUE_ID} .phone-link {
                background: linear-gradient(135deg, #EFF6FF 0%, #BFDBFE 100%);
                color: ${theme.primary};
                border-color: #BFDBFE;
            }

            .message-content-${UNIQUE_ID} .phone-link:hover {
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(30, 58, 138, 0.3);
            }

            .message-content-${UNIQUE_ID} .address-link {
                background: linear-gradient(135deg, #F0F9FF 0%, #E0F2FE 100%);
                color: #0369A1;
                border-color: #BAE6FD;
                line-height: 1.4;
            }

            .message-content-${UNIQUE_ID} .address-link:hover {
                background: linear-gradient(135deg, #0284C7 0%, #0369A1 100%);
                color: white;
                transform: translateY(-2px);
                box-shadow: 0 6px 20px rgba(3, 105, 161, 0.3);
            }

            .message-time-${UNIQUE_ID} {
                font-size: 11px;
                opacity: 0.6;
                margin-top: 8px;
                text-align: right;
                font-weight: 500;
            }

            .chat-input-area-${UNIQUE_ID} {
                padding: 20px 24px;
                background: linear-gradient(135deg, #ffffff 0%, #fafafa 100%);
                border-top: 1px solid rgba(191, 219, 254, 0.5);
                position: relative;
                box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.03);
            }

            .input-wrapper-${UNIQUE_ID} {
                display: flex;
                gap: 12px;
                align-items: center;
            }

            .message-input-${UNIQUE_ID} {
                flex: 1;
                padding: 14px 18px;
                border: 2px solid #E5E7EB;
                border-radius: 30px;
                font-size: 15px;
                outline: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                background: white;
                box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);
                min-height: 56px;
                resize: none;
                max-height: 150px;
                overflow-y: auto;
                line-height: 1.5;
                font-family: inherit;
            }

            .message-input-${UNIQUE_ID}:focus {
                border-color: ${theme.secondary};
                background: white;
                box-shadow: 0 4px 20px ${theme.secondary}26;
                transform: translateY(-1px);
            }

            .message-input-${UNIQUE_ID}::placeholder {
                color: #9CA3AF;
                font-weight: 500;
            }

            .send-button-${UNIQUE_ID} {
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                border: none;
                width: 56px;
                height: 56px;
                border-radius: 50%;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                min-width: 56px;
                min-height: 56px;
                box-shadow: 0 4px 15px rgba(30, 58, 138, 0.2);
                border: 2px solid rgba(255, 255, 255, 0.2);
            }

            .send-button-${UNIQUE_ID}:hover {
                transform: scale(1.1) rotate(10deg);
                box-shadow: 0 6px 25px rgba(30, 58, 138, 0.3);
            }

            .send-button-${UNIQUE_ID}:disabled {
                background: linear-gradient(135deg, #D1D5DB 0%, #9CA3AF 100%);
                cursor: not-allowed;
                transform: none;
                box-shadow: none;
            }

            .send-button-${UNIQUE_ID}:disabled:hover {
                transform: none;
            }

            .send-button-${UNIQUE_ID} svg {
                width: 24px;
                height: 24px;
                filter: drop-shadow(0 2px 3px rgba(0,0,0,0.2));
            }

            .quick-questions-${UNIQUE_ID} {
                display: grid;
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
                margin-top: 20px;
            }

            .quick-btn-${UNIQUE_ID} {
                padding: 14px;
                background: linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%);
                border: 1px solid #D1D5DB;
                border-radius: 16px;
                font-size: 14px;
                color: ${theme.primary};
                cursor: pointer;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                white-space: nowrap;
                min-height: 48px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-weight: 600;
                gap: 8px;
            }

            .quick-btn-${UNIQUE_ID}:hover {
                background: linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%);
                color: white;
                transform: translateY(-3px);
                box-shadow: 0 6px 20px rgba(30, 58, 138, 0.2);
                border-color: transparent;
            }

            .chat-messages-${UNIQUE_ID}::-webkit-scrollbar {
                width: 8px;
            }

            .chat-messages-${UNIQUE_ID}::-webkit-scrollbar-track {
                background: rgba(191, 219, 254, 0.2);
                border-radius: 4px;
                margin: 4px 0;
            }

            .chat-messages-${UNIQUE_ID}::-webkit-scrollbar-thumb {
                background: linear-gradient(135deg, #BFDBFE 0%, ${theme.secondary} 100%);
                border-radius: 4px;
                border: 2px solid rgba(255, 255, 255, 0.3);
            }

            .chat-messages-${UNIQUE_ID}::-webkit-scrollbar-thumb:hover {
                background: linear-gradient(135deg, ${theme.secondary} 0%, ${theme.primary} 100%);
            }

            /* ===== RESPONSIVE DESIGN ===== */
            @media screen and (max-width: 767px) {
                .chat-widget-${UNIQUE_ID} { bottom: 15px; right: 15px; }
                .chat-icon-${UNIQUE_ID} { width: 54px; height: 54px; }
                .chat-icon-${UNIQUE_ID} svg { width: 28px; height: 28px; }
                .chat-container-${UNIQUE_ID} { 
                    width: 94vw; 
                    max-width: 420px; 
                    height: 70vh; 
                    max-height: 520px; 
                    right: 50%; 
                    bottom: 80px; 
                    transform: translateX(50%) translateY(20px) scale(0.95); 
                }
                .chat-container-${UNIQUE_ID}.open { transform: translateX(50%) translateY(0) scale(1); }
                .quick-questions-${UNIQUE_ID} { grid-template-columns: 1fr; }
            }

            @media screen and (max-width: 480px) {
                .chat-widget-${UNIQUE_ID} { bottom: 0; right: 0; left: 0; }
                .chat-icon-${UNIQUE_ID} { 
                    width: 52px; 
                    height: 52px; 
                    position: fixed; 
                    right: 16px; 
                    bottom: 16px; 
                    left: auto; 
                    border: 2px solid white; 
                }
                .chat-icon-${UNIQUE_ID} svg { width: 26px; height: 26px; }
                .chat-container-${UNIQUE_ID} { 
                    position: fixed; 
                    top: 0; 
                    left: 0; 
                    right: 0; 
                    bottom: 0; 
                    width: 100%; 
                    height: 100%; 
                    max-width: 100%; 
                    max-height: 100%; 
                    border-radius: 0; 
                    transform: translateY(100%); 
                    border: none; 
                }
                .chat-container-${UNIQUE_ID}.open { transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);
    }

    // ==================== BUILD HTML ====================
    function buildHTML(clinic) {
        return `
            <div class="chat-icon-${UNIQUE_ID}" id="chatIcon-${UNIQUE_ID}">
                <svg viewBox="0 0 24 24" fill="white">
                    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                </svg>
            </div>
            
            <div class="chat-container-${UNIQUE_ID}" id="chatContainer-${UNIQUE_ID}">
                <div class="chat-header-${UNIQUE_ID}">
                    <div class="clinic-info-${UNIQUE_ID}">
                        <h3>${clinic.name}</h3>
                    </div>
                    <button class="close-btn-${UNIQUE_ID}" id="closeChat-${UNIQUE_ID}">×</button>
                </div>
                
                <div class="chat-messages-${UNIQUE_ID}" id="chatMessages-${UNIQUE_ID}">
                    <div class="welcome-text-${UNIQUE_ID}" id="welcomeText-${UNIQUE_ID}">
                        <strong>Welcome to<br>${clinic.name}!</strong>

                    </div>
                </div>
                
                <div class="chat-input-area-${UNIQUE_ID}">
                    <div class="input-wrapper-${UNIQUE_ID}">
                        <textarea 
                            id="messageInput-${UNIQUE_ID}" 
                            class="message-input-${UNIQUE_ID}"
                            placeholder="Type your message here..." 
                            autocomplete="off"
                            rows="1"
                        ></textarea>
                        <button class="send-button-${UNIQUE_ID}" id="sendButton-${UNIQUE_ID}">
                            <svg viewBox="0 0 24 24" fill="white">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="quick-questions-${UNIQUE_ID}">
                        <button class="quick-btn-${UNIQUE_ID}" data-question="What are your opening hours?">⏰ Hours</button>
                        <button class="quick-btn-${UNIQUE_ID}" data-question="Where is your clinic located?">📍 Location</button>
                        <button class="quick-btn-${UNIQUE_ID}" data-question="I want to book an appointment">📅 Appointment</button>
                        <button class="quick-btn-${UNIQUE_ID}" data-question="I have a dental emergency">🚑 Emergency</button>
                    </div>
                </div>
            </div>
        `;
    }

    // ==================== CHAT FUNCTIONALITY ====================
    function initChat(clinic) {
        const chatMessages = document.getElementById(`chatMessages-${UNIQUE_ID}`);
        const messageInput = document.getElementById(`messageInput-${UNIQUE_ID}`);
        const sendButton = document.getElementById(`sendButton-${UNIQUE_ID}`);
        const chatIcon = document.getElementById(`chatIcon-${UNIQUE_ID}`);
        const chatContainer = document.getElementById(`chatContainer-${UNIQUE_ID}`);
        const closeChat = document.getElementById(`closeChat-${UNIQUE_ID}`);
        const welcomeText = document.getElementById(`welcomeText-${UNIQUE_ID}`);
        const quickButtons = document.querySelectorAll(`.quick-btn-${UNIQUE_ID}`);

        let messageHistory = [];
        let lastUserMessage = '';
        let lastMessageTime = 0;
        let isOpen = false;

        // تحسين بناء النصوص بناءً على هيكل البيانات المختلف
        let servicesText = '';
        if (Array.isArray(clinic.services)) {
            servicesText = clinic.services.map(s => `• ${s}`).join('\n');
        } else if (typeof clinic.services === 'object' && clinic.services !== null) {
            servicesText = Object.values(clinic.services).flat().map(s => `• ${s}`).join('\n');
        } else {
            servicesText = '• Comprehensive dental services available';
        }

        let hoursText = '';
        if (clinic.hours && Object.keys(clinic.hours).length > 0) {
            hoursText = Object.entries(clinic.hours).map(([k,v]) => `${k}: ${v}`).join(', ');
        } else {
            hoursText = 'Please contact us for current hours';
        }

        let insuranceText = '';
        if (clinic.insurance && clinic.insurance.length > 0) {
            insuranceText = clinic.insurance.map(i => `• ${i}`).join('\n');
        } else {
            insuranceText = '• Most major insurance plans accepted\n• Please call to verify your coverage';
        }

        const systemPrompt = `You are ${clinic.name}'s AI assistant. Your role is to provide information ONLY.

CRITICAL RULES:
1. NEVER book appointments - ALWAYS say: "For appointments, please call our clinic at ${clinic.phone} during business hours."
2. NEVER set reminders
3. NEVER ask for personal information
4. ALWAYS identify as an AI assistant for ${clinic.name}
5. For emergencies: "For dental emergencies, please contact us immediately at ${clinic.phone}. If it's after hours, please go to the nearest emergency room or call 911."
6. Keep responses concise and helpful (2-3 sentences max)
7. Always end with a friendly tone but don't be repetitive

CLINIC INFO:
• Name: ${clinic.name}
• Address: ${clinic.address}
• Phone: ${clinic.phone}
• Hours: ${hoursText}

DOCTORS:
${clinic.doctors && clinic.doctors.length > 0 ? clinic.doctors.map(d => `• ${d.name} - ${d.specialties ? d.specialties.join(', ') : 'General Dentistry'}`).join('\n') : '• Our team of qualified dentists'}

SERVICES:
${servicesText}

INSURANCE:
${insuranceText}

EMERGENCY GUIDANCE:
• For knocked-out tooth: Keep tooth moist. If dirty, rinse gently with warm water. Try to reinsert into socket. If not possible, place in cheek, milk, or water. Come immediately.
• For severe pain, swelling, or trauma: Contact us immediately or go to emergency room.

FORMATTING:
• Use phone-link: <a href="tel:${clinic.phone}">${clinic.phone}</a>
• Use address-link: <a href="https://maps.google.com/?q=${encodeURIComponent(clinic.address)}">${clinic.address}</a>
• Break long addresses with <br> tags
• Be friendly, professional, and empathetic`;

        messageHistory.push({ role: 'system', content: systemPrompt });

        function openChat() {
            isOpen = true;
            chatContainer.classList.add('open');
            messageInput.focus();
            chatIcon.classList.add('no-animation');
            updateSendButton();
        }

        function closeChatWindow() {
            chatContainer.classList.remove('open');
            setTimeout(() => {
                isOpen = false;
                chatIcon.classList.remove('no-animation');
            }, 300);
        }

        function addMessage(content, isUser = false) {
            // إخفاء نص الترحيب عند إرسال أول رسالة
            if (welcomeText && !welcomeText.classList.contains('hidden')) {
                welcomeText.classList.add('hidden');
            }

            const messageDiv = document.createElement('div');
            messageDiv.className = `message-${UNIQUE_ID} ${isUser ? `user-message-${UNIQUE_ID}` : `bot-message-${UNIQUE_ID}`}`;
            
            const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            
            let processedContent = content
                .replace(/<a href="tel:(.*?)".*?>(.*?)<\/a>/g, 
                    '<a href="tel:$1" class="phone-link">$2</a>')
                .replace(/<a href="https:\/\/maps\.google\.com\/\?q=.*?".*?>(.*?)<\/a>/g, 
                    (match, address) => {
                        const encodedAddress = encodeURIComponent(clinic.address);
                        const formattedAddress = clinic.address.replace(/, /g, ',<br>');
                        return `<a href="https://maps.google.com/?q=${encodedAddress}" target="_blank" class="address-link">${formattedAddress}</a>`;
                    })
                .replace(/\n/g, '<br>');
            
            messageDiv.innerHTML = `
                <div class="message-content-${UNIQUE_ID}">${processedContent}</div>
                <div class="message-time-${UNIQUE_ID}">${time}</div>
            `;
            
            chatMessages.appendChild(messageDiv);
            scrollToBottom();
        }

        function showTypingIndicator() {
            const typingMessage = document.createElement('div');
            typingMessage.className = `message-${UNIQUE_ID} bot-message-${UNIQUE_ID} typing-message-${UNIQUE_ID}`;
            typingMessage.id = `typingMessage-${UNIQUE_ID}`;
            typingMessage.innerHTML = `
                <div class="typing-indicator-${UNIQUE_ID}">
                    <div class="typing-dot-${UNIQUE_ID}"></div>
                    <div class="typing-dot-${UNIQUE_ID}"></div>
                    <div class="typing-dot-${UNIQUE_ID}"></div>
                </div>
            `;
            chatMessages.appendChild(typingMessage);
            scrollToBottom();
        }

        function hideTypingIndicator() {
            const typingMessage = document.getElementById(`typingMessage-${UNIQUE_ID}`);
            if (typingMessage) {
                typingMessage.remove();
            }
        }

        function scrollToBottom() {
            setTimeout(() => {
                chatMessages.scrollTo({
                    top: chatMessages.scrollHeight,
                    behavior: 'smooth'
                });
            }, 100);
        }

        function updateSendButton() {
            sendButton.disabled = messageInput.value.trim() === '';
        }

        function autoResizeTextarea() {
            messageInput.style.height = 'auto';
            messageInput.style.height = Math.min(messageInput.scrollHeight, 150) + 'px';
        }

        async function sendToGroq(userMessage) {
            const GROQ_API_KEY = clinic.groqApiKey || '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';
            
            if (!GROQ_API_KEY || GROQ_API_KEY.trim() === '') {
                const errorMsg = `I'm currently being configured. For immediate assistance, please call us at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a>.`;
                addMessage(errorMsg, false);
                return;
            }
            
            // تحسين الردود على الأسئلة الشائعة
            const lowerMessage = userMessage.toLowerCase();
            
            // للأسئلة عن الحجز
            if (lowerMessage.includes('book') || 
                lowerMessage.includes('appointment') ||
                lowerMessage.includes('schedule') ||
                lowerMessage.includes('reserve') ||
                lowerMessage.includes('make an appointment')) {
                
                const response = `To schedule an appointment, please call us at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a> during our business hours. Our team will be happy to assist you with scheduling.`;
                addMessage(response, false);
                return;
            }
            
            // للطوارئ
            if (lowerMessage.includes('emergency') ||
                lowerMessage.includes('urgent') ||
                lowerMessage.includes('pain') ||
                lowerMessage.includes('broken tooth') ||
                lowerMessage.includes('knocked out') ||
                lowerMessage.includes('swelling') ||
                lowerMessage.includes('trauma')) {
                
                const response = `For dental emergencies, please contact us immediately at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a>. If it's after hours or you have severe symptoms, please go to the nearest emergency room or call 911.`;
                addMessage(response, false);
                return;
            }
            
            // للأسئلة عن السعر والتكلفة
            if (lowerMessage.includes('price') ||
                lowerMessage.includes('cost') ||
                lowerMessage.includes('how much') ||
                lowerMessage.includes('fee')) {
                
                const response = `For specific pricing information, please call us at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a>. Costs vary depending on treatment needs and insurance coverage.`;
                addMessage(response, false);
                return;
            }
            
            messageHistory.push({ role: 'user', content: userMessage });
            
            try {
                showTypingIndicator();
                
                const response = await fetch(CONFIG.GROQ_API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${GROQ_API_KEY}`
                    },
                    body: JSON.stringify({
                        model: CONFIG.MODEL,
                        messages: messageHistory,
                        temperature: 0.7,
                        max_tokens: 300,
                        top_p: 0.9,
                        stream: false
                    })
                });

                if (!response.ok) {
                    throw new Error(`API error: ${response.status}`);
                }

                const data = await response.json();
                let botResponse = data.choices[0].message.content;
                
                // تنظيف الردود من العبارات المتكررة
                botResponse = botResponse
                    .replace(/please call us at.*?again/gi, '')
                    .replace(/don't hesitate to call/gi, 'please call')
                    .replace(/feel free to contact/gi, 'please contact');
                
                // إضافة رقم الهاتف إذا لم يكن موجود
                if (!botResponse.includes(clinic.phone) && 
                    !botResponse.includes('phone-link') &&
                    !botResponse.includes('href="tel')) {
                    botResponse += ` For more information, please call us at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a>.`;
                }
                
                messageHistory.push({ role: 'assistant', content: botResponse });
                hideTypingIndicator();
                addMessage(botResponse, false);
                
            } catch (error) {
                console.error('API Error:', error);
                hideTypingIndicator();
                
                const fallbackResponse = `I apologize, but I'm having trouble connecting right now. 😔 For immediate assistance, please call us at <a href="tel:${clinic.phone}" class="phone-link">${clinic.phone}</a>.`;
                addMessage(fallbackResponse, false);
            }
        }

        // Event Listeners
        chatIcon.addEventListener('click', () => {
            if (!isOpen) openChat();
        });

        closeChat.addEventListener('click', () => {
            if (isOpen) closeChatWindow();
        });

        document.addEventListener('click', function(event) {
            const chatWidget = document.querySelector(`.chat-widget-${UNIQUE_ID}`);
            if (isOpen && chatWidget && !chatWidget.contains(event.target)) {
                closeChatWindow();
            }
        });

        sendButton.addEventListener('click', () => {
            const message = messageInput.value.trim();
            if (message && !sendButton.disabled) {
                addMessage(message, true);
                messageInput.value = '';
                messageInput.style.height = 'auto';
                sendToGroq(message);
                updateSendButton();
            }
        });

        messageInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendButton.click();
            }
            
            if (e.key === 'Enter' && e.shiftKey) {
                // Allow Shift+Enter for new line
                e.preventDefault();
                const start = this.selectionStart;
                const end = this.selectionEnd;
                this.value = this.value.substring(0, start) + '\n' + this.value.substring(end);
                this.selectionStart = this.selectionEnd = start + 1;
                autoResizeTextarea();
                updateSendButton();
            }
        });

        messageInput.addEventListener('input', function() {
            autoResizeTextarea();
            updateSendButton();
        });

        quickButtons.forEach(button => {
            button.addEventListener('click', () => {
                const question = button.getAttribute('data-question');
                addMessage(question, true);
                sendToGroq(question);
            });
        });

        updateSendButton();
        scrollToBottom();
    }

    // ==================== FIX CLINIC DATA ====================
    function fixClinicData(clinic) {
        // إضافة groqApiKey إذا كان مفقوداً
        if (!clinic.groqApiKey) {
            clinic.groqApiKey = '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';
        }
        
        // التأكد من وجود doctors كمصفوفة
        if (!clinic.doctors || !Array.isArray(clinic.doctors)) {
            clinic.doctors = [];
        }
        
        // التأكد من وجود services
        if (!clinic.services) {
            clinic.services = ['General Dentistry', 'Emergency Care'];
        }
        
        // التأكد من وجود hours
        if (!clinic.hours || Object.keys(clinic.hours).length === 0) {
            clinic.hours = {
                'Monday-Friday': '9:00 AM - 5:00 PM',
                'Saturday-Sunday': 'Closed'
            };
        }
        
        // التأكد من وجود insurance
        if (!clinic.insurance || !Array.isArray(clinic.insurance)) {
            clinic.insurance = ['Most major insurance plans accepted'];
        }
        
        return clinic;
    }

    // ==================== INIT WIDGET ====================
    async function init() {
        try {
            const response = await fetch(CONFIG.API_ENDPOINT);
            const clinicsData = await response.json();
            let clinic = clinicsData[CLINIC_ID];

            if (!clinic) {
                console.error(`❌ Clinic "${CLINIC_ID}" not found`);
                return;
            }

            // إصلاح بيانات العيادات التي بها مشاكل
            clinic = fixClinicData(clinic);

            const container = document.createElement('div');
            container.className = `chat-widget-${UNIQUE_ID}`;
            container.innerHTML = buildHTML(clinic);
            document.body.appendChild(container);

            injectStyles(clinic.theme);
            initChat(clinic);

            console.log(`✅ Dental Widget loaded for: ${clinic.name} (ID: ${UNIQUE_ID})`);

        } catch (error) {
            console.error('❌ Widget initialization failed:', error);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();