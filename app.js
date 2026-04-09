// ── Credentials (hardcoded, no backend) ──────────────────────────
const USERS = [
  { username: 'user1', password: 'user123', name: 'Rahul Sharma' },
  { username: 'user2', password: 'user456', name: 'Priya Mehta' },
  { username: 'demo',  password: 'demo',    name: 'Demo User' },
];

const ADMIN = { username: 'admin', password: 'admin123', name: 'Alpha Support' };

// ── Session helpers ───────────────────────────────────────────────
function setSession(role, name) {
  sessionStorage.setItem('role', role);
  sessionStorage.setItem('name', name);
}

function getSession() {
  return { role: sessionStorage.getItem('role'), name: sessionStorage.getItem('name') };
}

function requireAuth(expectedRole) {
  const { role } = getSession();
  if (!role) { window.location.href = 'index.html'; return false; }
  if (expectedRole && role !== expectedRole) {
    window.location.href = role === 'admin' ? 'admin.html' : 'main.html';
    return false;
  }
  return true;
}

function logout() {
  sessionStorage.clear();
  window.location.href = 'index.html';
}

// ── Chat storage (simulated per-user messages in sessionStorage) ──
function getChatKey(username) { return 'chat_' + username; }

function loadMessages(username) {
  return JSON.parse(sessionStorage.getItem(getChatKey(username)) || '[]');
}

function saveMessages(username, msgs) {
  sessionStorage.setItem(getChatKey(username), JSON.stringify(msgs));
}

// ── Acknowledgement shown while waiting for admin ────────────────
const WAIT_REPLIES = [
  "Thank you for your message! Our support team has been notified and will get back to you shortly. We appreciate your patience. 🙏",
  "We've received your query and our team will respond as soon as possible. Thank you for reaching out to Alpha Automation!",
  "Your message has been received. A support representative will be with you shortly — please bear with us for a moment.",
  "Thanks for getting in touch! We'll have someone from our team assist you very soon. Kindly stay on the chat.",
  "Got your message! Our team is on it and will respond shortly. Thank you for your patience.",
];

function getAutoReply() {
  return WAIT_REPLIES[Math.floor(Math.random() * WAIT_REPLIES.length)];
}

// ── Dummy chat history (shared between user chat & admin panel) ─────────
const DUMMY_CHATS = {
  'chat_rahul_sharma': [
    { from: 'admin', text: 'Hi Rahul! Welcome to Alpha Automation support. How can I help you today?', time: '09:10 AM' },
    { from: 'user',  text: 'Hi, I am getting an error while activating my Tally license. It says "License server not reachable".', time: '09:11 AM' },
    { from: 'admin', text: 'Could you check if port 9000 is blocked by your firewall? Also ensure your internet is active.', time: '09:12 AM' },
    { from: 'user',  text: 'Internet is fine. How do I check the firewall?', time: '09:13 AM' },
    { from: 'admin', text: 'Go to Windows Defender Firewall → Allow an app through firewall → make sure Tally is listed and both checkboxes are ticked.', time: '09:14 AM' },
    { from: 'user',  text: 'It worked! Thank you so much.', time: '09:16 AM' },
    { from: 'admin', text: 'Great to hear! Feel free to reach out anytime. Have a productive day!', time: '09:17 AM' },
  ],
  'chat_priya_mehta': [
    { from: 'admin', text: 'Hi Priya! Welcome to Alpha Automation support. How can I help you today?', time: '11:02 AM' },
    { from: 'user',  text: 'Hello, I need help with GSTR-1 filing from TallyPrime. I cannot find the export option.', time: '11:03 AM' },
    { from: 'admin', text: 'Go to Gateway of Tally → Display More Reports → GST Reports → GSTR-1. The Export button is at the bottom.', time: '11:04 AM' },
    { from: 'user',  text: 'I see the report but the export button is greyed out.', time: '11:06 AM' },
    { from: 'user',  text: 'Also some invoices seem to be missing from the report.', time: '11:07 AM' },
  ],
  'chat_demo_user': [
    { from: 'admin', text: 'Hi Demo User! Welcome to Alpha Automation support. How can I help you today?', time: '02:30 PM' },
    { from: 'user',  text: 'Hi, I wanted to know the pricing for TallyPrime renewal.', time: '02:31 PM' },
    { from: 'admin', text: 'Sure! It depends on your plan (Single/Multi-User). Could you share your serial number so I can pull up your account?', time: '02:32 PM' },
    { from: 'user',  text: 'Sure, my serial number is TSN-XXXX-YYYY.', time: '02:33 PM' },
    { from: 'admin', text: 'Got it! I have located your account. Your renewal is due next month. I will send the invoice to your registered email shortly.', time: '02:35 PM' },
  ],
};

function seedDummyChats() {
  Object.entries(DUMMY_CHATS).forEach(([key, msgs]) => {
    if (!sessionStorage.getItem(key)) sessionStorage.setItem(key, JSON.stringify(msgs));
  });
}

function now() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
