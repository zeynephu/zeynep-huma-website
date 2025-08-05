// DOM Elements
const chatbotContainer = document.getElementById('chatbot-container');
const chatbotToggle = document.getElementById('chatbot-toggle');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

// Chatbot State
let isChatbotExpanded = false;

// No API Key needed for simple chatbot
let OPENAI_API_KEY = '';

// Chatbot Knowledge Base
const botInfo = {
  name: "Zeynep Hüma Dilipak",
  education: "Currently studying foundation at Kaplan International College; Will start Computer Science and AI at Queen Mary University of London.",
  interests: "Artificial intelligence, data visualization, large language models (LLaMA, Anything LLM, RAG methods), technology and human development, e-learning development, virtual reality, digital design, and cross-cultural communication.",
  projects: "Data processing and visualization project for global gender-based education rate comparison, and various interactive learning materials using Articulate 360.",
  goals: "To specialize in AI and software development, and develop innovative technologies in the future.",
  certificates: "AI Fundamentals, Data Science with Python, Articulate 360 Specialist, and Web Development Fundamentals."
};

// Chatbot Toggle
chatbotToggle.addEventListener('click', () => {
  isChatbotExpanded = !isChatbotExpanded;
  
  if (isChatbotExpanded) {
    chatbotContainer.classList.remove('chatbot-collapsed');
    chatbotToggle.innerHTML = '<i class="fas fa-chevron-down"></i>';
    chatInput.focus();
  } else {
    chatbotContainer.classList.add('chatbot-collapsed');
    chatbotToggle.innerHTML = '<i class="fas fa-chevron-up"></i>';
  }
});

// Send Message
chatSend.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    sendMessage();
  }
});

// Message Sending Function
function sendMessage() {
  const message = chatInput.value.trim();
  if (!message) return;
  
  // Add user message
  addMessage('user', message);
  chatInput.value = '';
  
  // Show thinking message
  const loadingId = 'loading-' + Date.now();
  addMessage('bot', 'Thinking...', loadingId);
  
  // Simulate thinking delay (300-800ms)
  setTimeout(() => {
    // Remove loading message
    const loadingElement = document.getElementById(loadingId);
    if (loadingElement) {
      loadingElement.remove();
    }
    
    // Get simple response
    const response = getSimpleResponse(message);
    addMessage('bot', response);
  }, Math.random() * 500 + 300);
}

// Message Adding Function
function addMessage(sender, text, id = null) {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add(sender + '-message');
  messageDiv.textContent = text;
  
  if (id) {
    messageDiv.id = id;
  }
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Simple Response Function
function getSimpleResponse(message) {
  message = message.toLowerCase();
  
  // Greetings
  if (message.includes('hello') || message.includes('hi') || message.includes('hey') || message.includes('merhaba') || message.includes('selam')) {
    return 'Hello! How can I help you?';
  }
  
  // Name query
  if (message.includes('name') || message.includes('who are you') || message.includes('kimsin') || message.includes('adın')) {
    return `I'm ${botInfo.name}'s personal assistant.`;
  }
  
  // Education query
  if (message.includes('education') || message.includes('school') || message.includes('university') || message.includes('college') || 
      message.includes('eğitim') || message.includes('okul') || message.includes('üniversite')) {
    return `Education: ${botInfo.education}`;
  }
  
  // Interests query
  if (message.includes('interest') || message.includes('hobby') || message.includes('like') || 
      message.includes('ilgi') || message.includes('hobi') || message.includes('sevdiğin')) {
    return `Interests: ${botInfo.interests}`;
  }
  
  // Projects query
  if (message.includes('project') || message.includes('work') || message.includes('proje') || message.includes('çalışma')) {
    return `Projects: ${botInfo.projects}`;
  }
  
  // Goals query
  if (message.includes('goal') || message.includes('aim') || message.includes('future') || 
      message.includes('hedef') || message.includes('amaç') || message.includes('gelecek')) {
    return `Goals: ${botInfo.goals}`;
  }
  
  // Languages query
  if (message.includes('language') || message.includes('speak') || message.includes('dil') || message.includes('konuş')) {
    return 'Languages: Turkish (native) and English (advanced level)';
  }
  
  // Contact query
  if (message.includes('contact') || message.includes('email') || message.includes('mail') || 
      message.includes('iletişim') || message.includes('e-posta') || message.includes('eposta')) {
    return 'You can contact Zeynep Hüma Dilipak at dilipakzeynephuma@gmail.com';
  }
  
  // Articulate query
  if (message.includes('articulate') || message.includes('storyline') || message.includes('rise')) {
    return 'Zeynep has developed various interactive learning materials and presentations using Articulate 360 suite, including Storyline and Rise.';
  }
  
  // Certificates query
  if (message.includes('certificate') || message.includes('certification') || message.includes('credential') || 
      message.includes('sertifika') || message.includes('belge')) {
    return `Certificates: ${botInfo.certificates}`;
  }
  
  // Virtual Reality query
  if (message.includes('virtual reality') || message.includes('vr') || message.includes('sanal gerçeklik')) {
    return 'Zeynep is interested in Virtual Reality applications, especially in education and training contexts.';
  }
  
  // Digital Design query
  if (message.includes('design') || message.includes('ui') || message.includes('ux') || message.includes('tasarım')) {
    return 'Zeynep has an interest in Digital Design, including UI/UX design principles and creating creative digital content.';
  }
  
  // E-Learning query
  if (message.includes('e-learning') || message.includes('elearning') || message.includes('online learning')) {
    return 'Zeynep specializes in E-Learning Development, creating interactive and engaging educational content.';
  }
  
  // Default response
  return "I'm a simple assistant that can tell you about Zeynep Hüma Dilipak. You can ask about her education, interests, projects, goals, languages, certificates, or contact information.";
}

// No OpenAI API needed for this simple chatbot

// Chatbot Header click event
document.getElementById('chatbot-header').addEventListener('click', (e) => {
  // Toggle butonuna tıklanmadıysa
  if (e.target.id !== 'chatbot-toggle' && !e.target.closest('#chatbot-toggle')) {
    chatbotToggle.click();
  }
});

// Automatically open chatbot when page loads
window.addEventListener('load', () => {
  // Sayfanın yüklenmesinden 2 saniye sonra chatbot'u aç
  setTimeout(() => {
    if (!isChatbotExpanded) {
      chatbotToggle.click();
    }
  }, 2000);
});