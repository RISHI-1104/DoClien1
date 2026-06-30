const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');

// Initialize Firebase Admin globally
initializeApp();
const db = getFirestore();

// Import Automation Rules
const leadRouting = require('./automations/leadRouting');
const stockAlerts = require('./automations/stockAlerts');
const invoiceReminders = require('./automations/invoiceReminders');

// Chatbot function
const chatbot = require('./chatbot');

// Export functions to be deployed
exports.onLeadCreated = leadRouting.onLeadCreated(db);
exports.onProductUpdated = stockAlerts.onProductUpdated(db);
exports.dailyInvoiceReminders = invoiceReminders.dailyInvoiceReminders(db);
exports.geminiChat = chatbot.geminiChat;
