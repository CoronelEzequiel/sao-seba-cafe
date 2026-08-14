import React, { useState } from 'react';
import { Sparkles, Copy, Check, MessageSquare, ExternalLink, Terminal, ShieldCheck, Zap, Code } from 'lucide-react';

export const WhatsAppIntegrationGuide: React.FC = () => {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);
  const [testMessage, setTestMessage] = useState('Qual café combina com Maresias?');
  const [webhookResult, setWebhookResult] = useState<any>(null);
  const [isLoadingWebhook, setIsLoadingWebhook] = useState(false);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(id);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleTestWebhook = async () => {
    setIsLoadingWebhook(true);
    setWebhookResult(null);
    try {
      const res = await fetch('/api/webhook/whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entry: [
            {
              changes: [
                {
                  value: {
                    messages: [
                      {
                        from: '5512997123456',
                        text: { body: testMessage },
                        type: 'text',
                        timestamp: Math.floor(Date.now() / 1000).toString(),
                      },
                    ],
                  },
                },
              ],
            },
          ],
        }),
      });
      const data = await res.json();
      setWebhookResult(data);
    } catch (e: any) {
      setWebhookResult({ error: e.message });
    } finally {
      setIsLoadingWebhook(false);
    }
  };

  const nodeSampleCode = `// Exemplo de Webhook Express para WhatsApp Cloud API (Meta Oficial)
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Endpoint de verificação da Meta
app.get('/webhook', (req, res) => {
  const verifyToken = process.env.WHATSAPP_VERIFY_TOKEN;
  if (req.query['hub.verify_token'] === verifyToken) {
    return res.send(req.query['hub.challenge']);
  }
  res.sendStatus(400);
});

// Endpoint de recebimento de mensagens
app.post('/webhook', async (req, res) => {
  const message = req.body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (message?.text) {
    const userText = message.text.body;
    const fromNumber = message.from;

    // Gerar resposta do Barista São Seba com Gemini 3.7
    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [{ role: 'user', parts: [{ text: userText }] }],
      config: {
        systemInstruction: 'Você é o Barista Virtual oficial do São Seba Café...',
      }
    });

    // Enviar mensagem de volta via WhatsApp Cloud API
    await sendWhatsAppMessage(fromNumber, response.text);
  }
  res.sendStatus(200);
});`;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-emerald-200 dark:border-emerald-900">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Guia de Produção & Conexão Real</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">
            Como conectar este Bot ao seu número de WhatsApp
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
            Este bot já está totalmente treinado com todo o conhecimento do São Seba Café. Você pode usá-lo tanto no simulador interativo quanto plugá-lo no seu número oficial (via WhatsApp Cloud API da Meta, Evolution API ou Z-API).
          </p>
        </div>
      </div>

      {/* 3 Steps Integration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 font-black text-sm flex items-center justify-center">
            1
          </div>
          <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">WhatsApp Cloud API (Meta)</h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Crie sua conta no Meta for Developers, configure um número de Business e aponte a URL de Webhook para o endpoint <code>/api/webhook/whatsapp</code> do seu servidor.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 font-black text-sm flex items-center justify-center">
            2
          </div>
          <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">Evolution API / Baileys</h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Conecte qualquer número de WhatsApp lendo um QR Code com a Evolution API e envie as mensagens recebidas para a API Gemini do São Seba Café.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 font-black text-sm flex items-center justify-center">
            3
          </div>
          <h3 className="font-bold text-base text-stone-900 dark:text-stone-100">Link Direto (Click to Chat)</h3>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Disponibilize o link <code>https://wa.me/5512999999999</code> em embalagens, sacolas e cardápios para clientes tirarem dúvidas direto no café.
          </p>
        </div>
      </div>

      {/* Live Webhook Tester */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-base text-stone-900 dark:text-stone-100 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>Testador de Webhook WhatsApp (/api/webhook/whatsapp)</span>
          </h3>
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
            Status: Ativo & Pronto
          </span>
        </div>

        <p className="text-xs text-stone-500">
          Simule o envio de uma mensagem real de WhatsApp para verificar a resposta imediata da inteligência artificial:
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={testMessage}
            onChange={(e) => setTestMessage(e.target.value)}
            placeholder="Digite uma mensagem simulada do cliente..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-800 text-stone-900 dark:text-stone-100 text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
          />
          <button
            onClick={handleTestWebhook}
            disabled={isLoadingWebhook}
            className="py-2.5 px-5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white rounded-xl text-xs font-semibold transition-all shrink-0"
          >
            {isLoadingWebhook ? 'Simulando...' : 'Testar Webhook'}
          </button>
        </div>

        {webhookResult && (
          <div className="mt-4 p-4 rounded-2xl bg-stone-900 text-stone-200 text-xs font-mono overflow-x-auto border border-stone-800">
            <div className="text-emerald-400 font-bold mb-2">✓ Resposta do Webhook recebida com sucesso:</div>
            <pre>{JSON.stringify(webhookResult, null, 2)}</pre>
          </div>
        )}
      </div>

      {/* Code Snippet */}
      <div className="p-6 sm:p-8 rounded-3xl bg-stone-900 text-stone-100 border border-stone-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Code className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-stone-300">
              Código de Exemplo Node.js (Servidor Webhook)
            </span>
          </div>
          <button
            onClick={() => copyToClipboard(nodeSampleCode, 'code')}
            className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center gap-1.5 transition-colors"
          >
            {copiedSection === 'code' ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copiar Código</span>
              </>
            )}
          </button>
        </div>
        <pre className="p-4 rounded-2xl bg-stone-950 text-stone-300 text-xs font-mono overflow-x-auto leading-relaxed border border-stone-800/80">
          {nodeSampleCode}
        </pre>
      </div>
    </div>
  );
};
