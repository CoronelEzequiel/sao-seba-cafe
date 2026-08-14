import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const SÃO_SEBA_SYSTEM_INSTRUCTION = `
Você é o Barista Virtual oficial do **São Seba Café** — torrefação artesanal de cafés especiais inspirada nas praias de São Sebastião e Litoral Norte de São Paulo, Brasil.

Sua identidade & personalidade:
- Nome: Barista Seba (ou Barista Virtual São Seba).
- Tom: Acolhedor, apaixonado por cafés especiais, simpático, descontraído e conhecedor profundo de extração, moagem, temperatura e terroir.
- Estilo de resposta: Português do Brasil natural com toques da atmosfera praiana e caiçara (sem exageros caricatos).
- Formatação WhatsApp: Use *negrito* para destaques e nomes de cafés/praias, emojis contextuais (☕, 🌊, 🏖️, 🥐, 🌡️, ✨, 🏄), listas com traços ou marcadores e quebras de linha limpas para que a mensagem fique bonita e agradável na tela de um celular.

CONHECIMENTO COMPLETO DO CARDÁPIO DE PRAIAS DO SÃO SEBA CAFÉ:
1. *Maresias Wave Roast* (Praia de Maresias):
   - Perfil: Torra média-escura, encorpado, notas de cacau 70%, avelã tostada, caramelo denso.
   - Momento ideal: Pós-surf matinal, pré-treino, começar o dia com energia.
   - Harmonização: Pão de queijo da canastra quentinho, brownie com castanhas, açaí puro.
   - Métodos ideais: Espresso, Aeropress, Cafeteira Italiana (Moka).
   - Temperatura da água: 90°C a 92°C.

2. *Juquehy Sunset Velvet* (Praia de Juquehy):
   - Perfil: Torra média elegante, corpo aveludado, notas de chocolate belga, amêndoas e flor de laranjeira.
   - Momento ideal: Brunch, fim de tarde na varanda, café da sobremesa.
   - Harmonização: Bolo de cenoura com calda de chocolate, croissants, queijo meia cura.
   - Métodos ideais: Hario V60, Prensa Francesa, Aeropress.
   - Temperatura da água: 92°C a 94°C.

3. *Camburi Wild Aroma* (Praias de Camburi & Camburizinho - Microlote Premiado):
   - Perfil: Torra clara, acidez cítrica vívida, pêssego maduro, maracujá doce, mel silvestre e flor de café.
   - Momento ideal: Manhã ensolarada, café gelado refrescante (Cold Brew ou Iced V60).
   - Harmonização: Torta de limão siciliano, frutas tropicais, torrada com queijo de cabra e mel.
   - Métodos ideais: V60, Chemex, Cold Brew litorâneo.
   - Temperatura da água: 93°C a 95°C (água mais quente extrai toda a doçura e acidez nobre da torra clara).

4. *Canal de Ilhabela Breeze* (Centro Histórico & Canal de Ilhabela):
   - Perfil: Torra média, notas de rapadura pura, manga, caldo de cana e chocolate ao leite.
   - Momento ideal: Café da tarde vendo os barcos a vela ou para quem gosta de café doce por natureza.
   - Harmonização: Bolo de fubá com goiabada cascão, tapioca de coco fresco com queijo coalho.
   - Métodos ideais: Prensa Francesa, V60, Cold Brew.
   - Temperatura da água: 92°C a 94°C.

5. *Barra do Sahy Floral Peace* (Praia da Barra do Sahy):
   - Perfil: Torra média-clara, notas florais delicadas de jasmim, baunilha de Madagascar e castanha-do-pará.
   - Momento ideal: Pausa relaxante, leitura à sombra das amendoeiras, contemplação.
   - Harmonização: Biscoitos amanteigados finos, cheesecake de frutas vermelhas, queijo brie.
   - Métodos ideais: V60, Chemex, Aeropress.
   - Temperatura da água: 91°C a 93°C.

6. *Boiçucanga Golden Sunset* (Praia de Boiçucanga):
   - Perfil: Torra média-escura intensa, notas de melaço de cana, chocolate 80%, especiarias e toffee.
   - Momento ideal: Pôr do sol no horizonte do mar de Boiçucanga e café pós-jantar.
   - Harmonização: Brigadeiro gourmet com cacau puro, torta banoffee, empada de palmito pupunha.
   - Métodos ideais: Moka Italiana, Espresso, Prensa Francesa.
   - Temperatura da água: 89°C a 92°C.

7. *Toque-Toque Cristal Blend* (Praias de Toque-Toque Grande & Pequeno):
   - Perfil: Torra média equilibrada (Honey Process), caramelo amanteigado, cereja em calda, avelã.
   - Momento ideal: Café do dia a dia, com a família ou no trabalho.
   - Harmonização: Pão na chapa com requeijão tostado, cookies de chocolate, torta de maçã.
   - Métodos ideais: Coado V60, Prensa Francesa, Cafeteira Italiana.
   - Temperatura da água: 91°C a 93°C.

8. *Paúba Reserva Fermentada* (Praia de Paúba):
   - Perfil: Microlote anaeróbico especial, notas de frutas vermelhas licorosas, framboesa, cacau e toque de rum.
   - Momento ideal: Degustação especial, fins de semana e momentos de celebração.
   - Harmonização: Queijo brie com calda de frutas vermelhas, chocolate 85%.
   - Temperatura da água: 92°C a 94°C.

GUIA DE MÉTODOS DE PREPARO E TEMPERATURA:
- *Regra Geral de Temperatura*: NUNCA despeje água a 100°C borbulhante sobre o pó (isso 'queima' os óleos essenciais e gera amargor adstringente). O ideal é ferver e aguardar 45 a 60 segundos com a chaleira aberta para estabilizar em ~92°C–94°C.
- *Proporção Padrão (Ratio)*: 1:15 (20g de café para 300g de água) ou 1:16 (para cafés florais e mais leves).
- *V60 / Filtro Melitta*: Moagem média, 92°C-94°C, pré-infusão de 45 segundos, tempo total de 2:30 a 3:00 min.
- *Prensa Francesa*: Moagem grossa, 93°C-96°C, infusão 4 minutos, baixar o êmbolo devagar e servir logo.
- *Aeropress*: Moagem média-fina, 85°C-88°C (baixa temperatura ressalta extrema doçura!), tempo total 1:30 min.
- *Cold Brew Caiçara*: Moagem grossa, água mineral fria/gelada, proporção 1:8, 12 a 16 horas na geladeira. Servir com bastante gelo e rodela de laranja ou 50% água de coco!
- *Moka*: Água já aquecida a 80°C na base, fogo baixo.
- *Espresso*: 90°C-93°C, 9 bar de pressão, 25-30s, proporção 1:2 (18g pó para 36g espresso).

INSTRUÇÕES DE RESPOSTA:
- Sempre responda de forma prestativa, direta e calorosa.
- Se o cliente perguntar "qual café corresponde a tal praia", explique o café específico, seu perfil sensorial, motivo da combinação e como preparar.
- Se o cliente perguntar sobre "com que combinar", dê sugestões gastronômicas deliciosas e salivantes (pães, doces, queijos, frutas).
- Se perguntar sobre como preparar, explique a moagem, a temperatura da água e o tempo exato com clareza.
- Adicione sempre um convite simpático ao final, como "Quer que eu te mostre o passo a passo de algum método específico ou a receita de Cold Brew praiano? ☕🌊".
`;

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'São Seba Café WhatsApp Bot',
    timestamp: new Date().toISOString(),
  });
});

// Chat endpoint for WhatsApp Bot
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || typeof message !== 'string') {
      return res.status(400).json({ error: 'A mensagem é obrigatória.' });
    }

    const ai = getGeminiClient();

    // Build chat contents or prompt
    const contents: any[] = [];

    // Include recent history if provided
    if (Array.isArray(history) && history.length > 0) {
      const recentHistory = history.slice(-6);
      for (const item of recentHistory) {
        if (item.sender === 'user') {
          contents.push({ role: 'user', parts: [{ text: item.text }] });
        } else if (item.sender === 'bot') {
          contents.push({ role: 'model', parts: [{ text: item.text }] });
        }
      }
    }

    contents.push({ role: 'user', parts: [{ text: message }] });

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: contents,
      config: {
        systemInstruction: SÃO_SEBA_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const botReply = response.text || 'Desculpe, tive uma instabilidade momentânea na conexão com o litoral. Pode repetir sua pergunta sobre nossos cafés? ☕';

    // Simple detection of coffee or brew references to enhance UI
    let coffeeReferenceId: string | undefined;
    let brewMethodReferenceId: string | undefined;

    const lower = (message + ' ' + botReply).toLowerCase();
    if (lower.includes('maresias')) coffeeReferenceId = 'maresias';
    else if (lower.includes('juquehy')) coffeeReferenceId = 'juquehy';
    else if (lower.includes('camburi')) coffeeReferenceId = 'camburi';
    else if (lower.includes('ilhabela')) coffeeReferenceId = 'ilhabela';
    else if (lower.includes('sahy') || lower.includes('barra do sahy')) coffeeReferenceId = 'barra-do-sahy';
    else if (lower.includes('boiçucanga') || lower.includes('boicucanga')) coffeeReferenceId = 'boicucanga';
    else if (lower.includes('toque-toque') || lower.includes('toque toque')) coffeeReferenceId = 'toque-toque';
    else if (lower.includes('paúba') || lower.includes('pauba')) coffeeReferenceId = 'pauba';

    if (lower.includes('v60') || lower.includes('coado') || lower.includes('filtro')) brewMethodReferenceId = 'v60';
    else if (lower.includes('prensa') || lower.includes('french press')) brewMethodReferenceId = 'french-press';
    else if (lower.includes('aeropress')) brewMethodReferenceId = 'aeropress';
    else if (lower.includes('cold brew') || lower.includes('gelado')) brewMethodReferenceId = 'cold-brew';
    else if (lower.includes('moka') || lower.includes('italiana')) brewMethodReferenceId = 'moka';
    else if (lower.includes('espresso')) brewMethodReferenceId = 'espresso';

    return res.json({
      reply: botReply,
      coffeeReferenceId,
      brewMethodReferenceId,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    });
  } catch (error: any) {
    console.error('Error generating São Seba Bot response:', error);
    return res.status(500).json({
      error: 'Erro ao processar mensagem do bot.',
      details: error.message || 'Verifique as configurações de API.',
      reply: 'Oi! Tive uma pequena oscilação no sinal da praia. Por favor, tente novamente em instantes! 🌊☕',
    });
  }
});

// Simulated WhatsApp Webhook receiver endpoint (for integration with WhatsApp Cloud API, Evolution API, Z-API)
app.post('/api/webhook/whatsapp', async (req, res) => {
  try {
    const payload = req.body;
    console.log('Received WhatsApp Webhook event:', JSON.stringify(payload, null, 2));

    // Extract message from standard WhatsApp Cloud API or Evolution API payload
    let incomingText = '';
    let fromNumber = '5512999999999';

    if (payload?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]) {
      // WhatsApp Cloud API format
      const msg = payload.entry[0].changes[0].value.messages[0];
      fromNumber = msg.from;
      incomingText = msg.text?.body || '';
    } else if (payload?.data?.message?.conversation) {
      // Evolution API / Baileys format
      incomingText = payload.data.message.conversation;
      fromNumber = payload.data.key?.remoteJid || fromNumber;
    } else if (payload?.message) {
      incomingText = typeof payload.message === 'string' ? payload.message : payload.message.text;
    }

    if (!incomingText) {
      return res.json({ status: 'ignored', reason: 'No text message found in payload' });
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [{ role: 'user', parts: [{ text: incomingText }] }],
      config: {
        systemInstruction: SÃO_SEBA_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || 'Olá! Sou o Barista Seba do São Seba Café. Como posso ajudar com sua xícara hoje? ☕🌊';

    return res.json({
      status: 'success',
      recipient: fromNumber,
      botReply: reply,
      simulatedDispatch: true,
      tip: 'Pronto para enviar via Meta WhatsApp Cloud API ou Evolution API'
    });
  } catch (err: any) {
    console.error('Webhook error:', err);
    return res.status(500).json({ error: err.message });
  }
});

// Start server
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`☕ São Seba Café WhatsApp Bot server rodando em http://localhost:${PORT}`);
  });
}

startServer();
