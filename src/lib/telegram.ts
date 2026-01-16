// Telegram Bot Integration
// Add your Telegram Bot Token and Chat ID here

const TELEGRAM_BOT_TOKEN = '8204707932:AAF1pBZGmWdtibYca58kNUVnXPiCY48-S6g'; // Replace with your actual bot token
const TELEGRAM_CHAT_ID = '-5057729567'; // Replace with your group chat ID

interface OrderData {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    notes?: string;
  };
  products: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  date: string;
}

export const sendOrderToTelegram = async (orderData: OrderData): Promise<boolean> => {
  // Check if bot token and chat ID are configured
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.warn('Telegram bot not configured. Order details not sent to Telegram.');
    return false;
  }

  try {
    // Format the order message
    const message = formatOrderMessage(orderData);
    
    // Send message to Telegram
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Telegram API error:', errorData);
      return false;
    }

    console.log('Order sent to Telegram successfully');
    return true;
  } catch (error) {
    console.error('Error sending order to Telegram:', error);
    return false;
  }
};

const formatOrderMessage = (orderData: OrderData): string => {
  const { customer, products, total, date } = orderData;
  
  // Format date
  const orderDate = new Date(date).toLocaleString('sq-AL', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  // Build products list
  const productsList = products.map(product => {
    const packages = Math.floor(product.quantity / 4);
    return `• <b>${product.name}</b> - ${packages} pako (${product.quantity} copë) - €${product.price.toFixed(2)} c/u`;
  }).join('\n');

  // Build the complete message
  const message = `
🍯 <b>POROSI E RE - NONAS</b> 🍯

📅 <b>Data:</b> ${orderDate}

👤 <b>KLIENTI:</b>
• <b>Emri:</b> ${customer.name}
• <b>Email:</b> ${customer.email}
• <b>Telefoni:</b> ${customer.phone}
• <b>Adresa:</b> ${customer.address}
${customer.notes ? `• <b>Shënime:</b> ${customer.notes}` : ''}

🛒 <b>PRODUKTET:</b>
${productsList}

💰 <b>TOTALI:</b> €${total.toFixed(2)}

━━━━━━━━━━━━━━━━━━━━
⚡️ Kjo porosi duhet të përpunohet sa më shpejt të jetë e mundur!
  `.trim();

  return message;
};

// Configuration helper functions
export const configureTelegramBot = (botToken: string, chatId: string) => {
  // In a real app, you would save these to environment variables or a config file
  // For now, you need to manually update the constants above
  console.log('To configure the Telegram bot:');
  console.log('1. Replace TELEGRAM_BOT_TOKEN with:', botToken);
  console.log('2. Replace TELEGRAM_CHAT_ID with:', chatId);
  console.log('3. Update the constants in src/lib/telegram.ts');
};

export const testTelegramConnection = async (): Promise<boolean> => {
  if (!TELEGRAM_BOT_TOKEN) {
    console.error('Telegram bot token not configured');
    return false;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`);
    const data = await response.json();
    
    if (data.ok) {
      console.log('Telegram bot connection successful:', data.result);
      return true;
    } else {
      console.error('Telegram bot connection failed:', data);
      return false;
    }
  } catch (error) {
    console.error('Error testing Telegram connection:', error);
    return false;
  }
};