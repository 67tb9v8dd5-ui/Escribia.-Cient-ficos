// Función serverless de Vercel: actúa como intermediario seguro entre
// ESCRIBIA Científico (front-end) y la API de Anthropic.
// La API key NUNCA viaja al navegador del estudiante: vive solo aquí,
// como variable de entorno ANTHROPIC_API_KEY configurada en Vercel.

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.status(405).json({ error: { message: 'Método no permitido' } });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: { message: 'Falta configurar la variable de entorno ANTHROPIC_API_KEY en Vercel.' } });
    return;
  }

  let payload;
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch (e) {
    res.status(400).json({ error: { message: 'JSON inválido en la solicitud.' } });
    return;
  }

  const { sys, usr, maxT, tools } = payload || {};
  if (!usr) {
    res.status(400).json({ error: { message: 'Falta el campo "usr".' } });
    return;
  }

  const body = {
    model: 'claude-sonnet-4-20250514',
    max_tokens: maxT || 1000,
    system: sys,
    messages: [{ role: 'user', content: usr }]
  };
  if (tools) body.tools = tools;

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: { message: e.message || 'Error al contactar a Anthropic.' } });
  }
};
