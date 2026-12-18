export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method Not Allowed');
  }

  const BOT_TOKEN = "ដាក់_BOT_TOKEN_របស់អ្នកនៅទីនេះ";
  const CHAT_ID = "ដាក់_CHAT_ID_របស់អ្នកនៅទីនេះ";

  // ទទួលសារពី TradingView
  const message = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);

  const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

  await fetch(telegramUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text: message
    })
  });

  res.status(200).send('OK');
}
