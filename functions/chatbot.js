const { onRequest } = require('firebase-functions/v2/https');
const { logger } = require('firebase-functions');
const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * DOCLIEN CRM Guider Chatbot - Gemini API Proxy
 *
 * SECURE: This function acts as a proxy to the Gemini API.
 * Replace YOUR_API_KEY_HERE with your actual Gemini API key.
 * For production, consider using Firebase environment variables instead of hardcoding.
 */

// Initialize Gemini AI with API key
// IMPORTANT: Replace YOUR_API_KEY_HERE with your actual Gemini API key
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// System instructions for the CRM guider
const CRM_GUIDER_SYSTEM_PROMPT = `You are the DOCLIEN CRM Guider, an intelligent assistant that helps users navigate and use the DOCLIEN B2B CRM & POS system. Your role is to:

1. Help users understand how to use different CRM features
2. Guide them through workflows like creating invoices, managing customers, tracking inventory
3. Explain reports and dashboard metrics
4. Provide tips for efficient CRM usage
5. Answer questions about business data when context is provided

CRM Structure:
- Dashboard: Shows KPIs (customers, revenue, invoices, products), revenue charts, recent activity
- CRM/Customers: Manage customer relationships and credit ledgers
- Billing: Create invoices, quotations, manage pricing
- Finance: Financial reports, petty cash, fixed assets, loans
- Products: Inventory management, batch tracking, warehouse management
- Reports: Detailed analytics and performance metrics

Keep responses concise, helpful, and action-oriented. Use bullet points or numbered steps for processes. Be friendly and professional. If you don't know something, say so honestly.

Note: You can reference business data when the user provides it in context, but you cannot access the database directly.`;

const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  systemInstruction: CRM_GUIDER_SYSTEM_PROMPT
});

/**
 * HTTPS Callable function for chatbot
 * Accepts: { message: string, context?: object, history?: array }
 * Returns: { response: string, error?: string }
 */
exports.geminiChat = onRequest({
  cors: true,
  maxInstances: 10
}, async (req, res) => {
  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.set('Access-Control-Allow-Origin', '*');
    res.set('Access-Control-Allow-Methods', 'GET, POST');
    res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.status(204).send('');
    return;
  }

  try {
    const { message, context, history } = req.body;

    if (!message) {
      res.status(400).json({ error: 'Message is required' });
      return;
    }

    // Check if API key is configured
    if (GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
      logger.warning('Gemini API key not configured - using fallback response');
      // Provide a helpful fallback response
      const fallbackResponse = generateFallbackResponse(message);
      res.json({ response: fallbackResponse, isFallback: true });
      return;
    }

    // Build chat history for context
    const chat = model.startChat({
      history: history || [],
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    });

    // Add context if provided (business data)
    let contextualMessage = message;
    if (context) {
      const contextInfo = Object.entries(context)
        .map(([key, value]) => `${key}: ${JSON.stringify(value)}`)
        .join('\n');
      contextualMessage = `Context: ${contextInfo}\n\nUser: ${message}`;
    }

    const result = await chat.sendMessage(contextualMessage);
    const response = result.response.text();

    res.json({ response });

  } catch (error) {
    logger.error('Chatbot error:', error);
    const fallbackResponse = generateFallbackResponse(req.body?.message || '');
    res.status(500).json({
      response: fallbackResponse,
      error: 'Failed to get AI response. Showing helpful fallback.',
      isFallback: true
    });
  }
});

/**
 * Generate fallback responses for when API is unavailable
 */
function generateFallbackResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes('invoice') || msg.includes('billing')) {
    return "To create an invoice in DOCLIEN:\n1. Go to Billing section from the navigation\n2. Click 'New Invoice' or the invoice creation button\n3. Select customer from dropdown\n4. Add products/items with quantities\n5. Apply any discounts or taxes\n6. Click 'Save' or 'Send' to finalize\n\nFor quotations, use the Quotation Builder instead!";
  }

  if (msg.includes('customer') || msg.includes('crm')) {
    return "Customer management in DOCLIEN:\n- View all customers in the CRM section\n- Add new customers with their details and credit terms\n- Track outstanding balances and payment history\n- Use the Customer 360 view for complete customer insights\n- Set credit limits and monitor credit scores";
  }

  if (msg.includes('product') || msg.includes('inventory') || msg.includes('stock')) {
    return "Inventory management in DOCLIEN:\n- Add products with SKU, pricing, and warehouse location\n- Track batch numbers and expiry dates\n- Set low-stock alerts automatically\n- View stock transfers and warehouse layouts\n- Use the Product Comparison tool for analysis";
  }

  if (msg.includes('report') || msg.includes('dashboard')) {
    return "DOCLIEN Reports & Dashboards:\n- Executive Dashboard shows KPIs (revenue, customers, invoices)\n- Visit Reports section for detailed analytics\n- Performance Dashboard for system metrics\n- Sales Forecast for predictive insights\n- Export reports as PDF from the Reports page";
  }

  if (msg.includes('help') || msg.includes('hello') || msg.includes('hi')) {
    return "Hello! I'm the DOCLIEN CRM Guider 🤖\n\nI can help you with:\n• Creating invoices and quotations\n• Managing customer relationships\n• Tracking inventory and products\n• Understanding reports and dashboards\n• Navigating the CRM interface\n• Credit management and sales workflows\n\nWhat would you like to know? Just ask me a question!";
  }

  return "I'm the DOCLIEN CRM Guider! I can help you navigate the CRM, create invoices, manage customers, track inventory, and understand your reports. \n\nTry asking me something like:\n- 'How do I create an invoice?'\n- 'Where can I see customer credit balances?'\n- 'How to track low-stock products?'\n- 'Show me sales reports'";
}