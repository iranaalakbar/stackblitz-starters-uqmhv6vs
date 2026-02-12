import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json();
  const { carModel, name, phone, dates, price } = body;

  // Твои данные уже вписаны сюда:
  const token = '8542297987:AAGzMy8ZQouvgDG0E5xyDF4UWDmtqRNHa8s';
  const chatId = '-1003860523068';

  const message = `
🚖 **НОВАЯ БРОНЬ!**
---
🚗 **Авто:** ${carModel}
👤 **Клиент:** ${name || 'Не указано'}
📱 **Телефон:** ${phone}
📅 **Даты:** ${dates}
💰 **Сумма:** ${price} AZN
ℹ️ **Статус:** Ожидает подтверждения
  `;

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown',
        }),
      }
    );

    if (!response.ok) {
      // Если ошибка со стороны Телеграма
      const errorData = await response.json();
      console.error('Telegram Error:', errorData);
      return NextResponse.json({ success: false, error: errorData });
    }

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error('Fetch Error:', e);
    return NextResponse.json({ success: false, error: e });
  }
}
