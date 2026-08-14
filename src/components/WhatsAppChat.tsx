import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, QuickPrompt, CoffeeProfile } from '../types';
import { QUICK_PROMPTS, SÃO_SEBA_COFFEES, SÃO_SEBA_BREW_METHODS } from '../data/coffeeCatalog';
import { formatWhatsAppText } from '../utils/whatsappFormatter';
import {
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Sparkles,
  Phone,
  Video,
  MoreVertical,
  Check,
  CheckCheck,
  RotateCcw,
  Smile,
  Paperclip,
  Coffee,
  MapPin,
  Thermometer,
  Play,
  Pause,
  Copy,
  Info,
  ChevronRight,
  Sun,
  Waves
} from 'lucide-react';

interface WhatsAppChatProps {
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
  onNavigateToTab?: (tab: string) => void;
}

export const WhatsAppChat: React.FC<WhatsAppChatProps> = ({
  initialPrompt,
  onClearInitialPrompt,
  onNavigateToTab,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: 'Olá! Seja muito bem-vindo ao *São Seba Café*! ☕🌊\n\nSou o *Barista Seba*, seu especialista em cafés especiais e nas praias de São Sebastião e Litoral Norte.\n\nComo posso te ajudar hoje? Posso te contar:\n• *Qual café combina com cada praia* (Maresias, Juquehy, Camburi, Ilhabela...)\n• *Com o que combinar* cada café (bolos, pão de queijo da canastra, queijos, frutas)\n• *Qual o melhor momento* para tomar cada torra (pós-surf, pôr do sol, brunch)\n• *Como preparar* com a temperatura da água e proporção exata para cada método!\n\nO que gostaria de descobrir?',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      status: 'read',
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPlayingAudioId, setIsPlayingAudioId] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [selectedQuickCategory, setSelectedQuickCategory] = useState<string>('todos');
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Play incoming message beep using Web Audio API
  const playNotificationSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.08); // A5
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {
      // Audio not permitted or supported
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Handle external prompt passed from other tabs (e.g. catalog or calculator)
  useEffect(() => {
    if (initialPrompt) {
      handleSendMessage(initialPrompt);
      if (onClearInitialPrompt) onClearInitialPrompt();
    }
  }, [initialPrompt]);

  // Text-To-Speech (Audio Voice Message simulation in Brazilian Portuguese)
  const handlePlayVoice = (text: string, msgId: string) => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não suporta reprodução de áudio TTS.');
      return;
    }

    if (isPlayingAudioId === msgId) {
      window.speechSynthesis.cancel();
      setIsPlayingAudioId(null);
      return;
    }

    window.speechSynthesis.cancel();
    // Clean markdown characters for smooth speech
    const cleanText = text.replace(/[*_~`#•]/g, '').replace(/https?:\/\/\S+/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.05;

    // Try to find a Portuguese voice
    const voices = window.speechSynthesis.getVoices();
    const ptVoice = voices.find((v) => v.lang.includes('pt-BR') || v.lang.includes('pt'));
    if (ptVoice) {
      utterance.voice = ptVoice;
    }

    utterance.onend = () => {
      setIsPlayingAudioId(null);
    };
    utterance.onerror = () => {
      setIsPlayingAudioId(null);
    };

    setIsPlayingAudioId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  // Recording Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setRecordingSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isTyping) return;

    const userTimestamp = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const userMsgId = 'user-' + Date.now();

    const newMessages: ChatMessage[] = [
      ...messages,
      {
        id: userMsgId,
        sender: 'user',
        text: text,
        timestamp: userTimestamp,
        status: 'sent',
      },
    ];

    setMessages(newMessages);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Call backend API
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: newMessages.slice(-8).map((m) => ({ sender: m.sender, text: m.text })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Falha na resposta do servidor');
      }

      playNotificationSound();

      setMessages((prev) => [
        ...prev,
        {
          id: 'bot-' + Date.now(),
          sender: 'bot',
          text: data.reply,
          timestamp: data.timestamp || new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          status: 'read',
          coffeeReferenceId: data.coffeeReferenceId,
          brewMethodReferenceId: data.brewMethodReferenceId,
        },
      ]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: 'bot-err-' + Date.now(),
          sender: 'bot',
          text: '🌊 Oi! Ocorreu uma pequena oscilação temporária no sinal do litoral. Por favor, tente enviar novamente sua pergunta!',
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          status: 'read',
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSimulateVoiceSend = () => {
    if (isRecording) {
      setIsRecording(false);
      handleSendMessage('Olá Barista Seba! Pode me indicar um café com notas de chocolate e me ensinar a temperatura correta da água?');
    } else {
      setIsRecording(true);
    }
  };

  const handleCopyMessage = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(id);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const handleClearChat = () => {
    if (window.confirm('Deseja reiniciar a conversa do WhatsApp com o Barista Seba?')) {
      window.speechSynthesis?.cancel();
      setIsPlayingAudioId(null);
      setMessages([
        {
          id: 'welcome-reset',
          sender: 'bot',
          text: 'Conversa reiniciada! ☕🌊\n\nOi de novo! Sou o *Barista Seba*. Como posso ajudar com os cafés especiais de São Sebastião agora?',
          timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
          status: 'read',
        },
      ]);
    }
  };

  const filteredQuickPrompts =
    selectedQuickCategory === 'todos'
      ? QUICK_PROMPTS
      : QUICK_PROMPTS.filter((p) => p.category === selectedQuickCategory);

  return (
    <div className="flex flex-col h-[760px] max-h-[85vh] bg-stone-100 dark:bg-stone-950 rounded-3xl overflow-hidden border border-stone-300 dark:border-stone-800 shadow-xl">
      {/* WhatsApp Header (Green Bar) */}
      <div className="bg-[#075E54] dark:bg-[#128C7E] text-white px-4 py-3 sm:px-6 flex items-center justify-between shadow-sm z-10">
        <div className="flex items-center gap-3">
          {/* Avatar with status indicator */}
          <div className="relative">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-amber-800 text-white flex items-center justify-center font-bold text-base border-2 border-white/40 shadow-inner">
              ☕
            </div>
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-[#075E54] rounded-full" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="font-bold text-sm sm:text-base tracking-wide flex items-center gap-1.5">
                São Seba Café • Barista
              </h2>
              {/* Verified Badge */}
              <span
                className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-400 text-stone-900 text-[10px] font-black"
                title="Conta Comercial Oficial Verificada"
              >
                ✓
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-emerald-100 flex items-center gap-1 font-normal">
              {isTyping ? (
                <span className="font-semibold text-white animate-pulse">digitando resposta...</span>
              ) : (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping inline-block" />
                  <span>online • São Sebastião, SP</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1 sm:gap-2 text-white/90">
          <button
            onClick={handleClearChat}
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-xs flex items-center gap-1"
            title="Reiniciar conversa"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Limpar</span>
          </button>
        </div>
      </div>

      {/* Quick Category Filter Bar */}
      <div className="bg-[#e9ecef] dark:bg-stone-900 px-4 py-2 border-b border-stone-200 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto text-xs shrink-0">
        <span className="text-[11px] font-semibold text-stone-500 mr-1 hidden sm:inline">Dúvidas Rápidas:</span>
        {[
          { id: 'todos', label: '✨ Todas' },
          { id: 'praias', label: '🏖️ Praias' },
          { id: 'temperatura', label: '🌡️ Temperatura' },
          { id: 'harmonizacao', label: '🥐 Harmonização' },
          { id: 'preparo', label: '⏳ Métodos' },
          { id: 'momentos', label: '🌅 Momentos' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedQuickCategory(cat.id)}
            className={`px-2.5 py-1 rounded-full whitespace-nowrap text-xs transition-colors ${
              selectedQuickCategory === cat.id
                ? 'bg-[#075E54] text-white font-medium shadow-xs'
                : 'bg-white dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-300 dark:border-stone-700 hover:bg-stone-100'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Chat Messages Body with WhatsApp Wallpaper Pattern */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#EFEAE2] dark:bg-[#0b141a] bg-opacity-95">
        {/* Security & Encryption Notice */}
        <div className="flex justify-center">
          <div className="bg-amber-100/80 dark:bg-stone-800/80 text-amber-900 dark:text-amber-200 text-[11px] px-4 py-1.5 rounded-xl text-center max-w-md shadow-2xs border border-amber-200/60 dark:border-stone-700">
            🔒 As mensagens do Barista São Seba são geradas com conhecimento artesanal de cafés especiais e das praias de São Sebastião.
          </div>
        </div>

        {/* Messages List */}
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          const coffeeRef = msg.coffeeReferenceId
            ? SÃO_SEBA_COFFEES.find((c) => c.id === msg.coffeeReferenceId)
            : null;
          const brewRef = msg.brewMethodReferenceId
            ? SÃO_SEBA_BREW_METHODS.find((b) => b.id === msg.brewMethodReferenceId)
            : null;

          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-full`}
            >
              {/* Message Bubble */}
              <div
                className={`relative px-4 py-2.5 rounded-2xl max-w-[88%] sm:max-w-[78%] shadow-xs transition-all ${
                  isUser
                    ? 'bg-[#D9FDD3] dark:bg-[#005c4b] text-stone-900 dark:text-stone-100 rounded-tr-xs'
                    : 'bg-white dark:bg-[#202c33] text-stone-900 dark:text-stone-100 rounded-tl-xs'
                }`}
              >
                {/* Bot name header on first message or bot bubbles */}
                {!isUser && (
                  <div className="text-[11px] font-bold text-[#075E54] dark:text-[#25D366] mb-1 flex items-center gap-1">
                    <span>Barista Seba</span>
                    <span className="text-[9px] px-1 py-0.2 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                      Oficial
                    </span>
                  </div>
                )}

                {/* Message Body */}
                <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap select-text">
                  {formatWhatsAppText(msg.text)}
                </div>

                {/* Referenced Coffee Card Attachment */}
                {coffeeRef && !isUser && (
                  <div className="mt-3 p-3 rounded-xl bg-amber-50/80 dark:bg-stone-800/80 border border-amber-200 dark:border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-amber-600" />
                        <span>{coffeeRef.name} ({coffeeRef.beach})</span>
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                        Torra {coffeeRef.roastLevel} • Temp: {coffeeRef.waterTemp.split(' ')[0]}
                      </div>
                    </div>
                    {onNavigateToTab && (
                      <button
                        onClick={() => onNavigateToTab('catalogo')}
                        className="px-2.5 py-1 rounded-lg bg-amber-700 text-white text-[11px] font-medium flex items-center gap-1 hover:bg-amber-800 transition-colors"
                      >
                        <span>Ver no Cardápio</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}

                {/* Referenced Brew Method Attachment */}
                {brewRef && !isUser && (
                  <div className="mt-3 p-3 rounded-xl bg-blue-50/80 dark:bg-stone-800/80 border border-blue-200 dark:border-stone-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-bold text-blue-900 dark:text-blue-300 flex items-center gap-1">
                        <Thermometer className="w-3 h-3 text-rose-500" />
                        <span>Guia de Preparo: {brewRef.name}</span>
                      </div>
                      <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5">
                        Temperatura: {brewRef.waterTemp} • Proporção: {brewRef.ratio.split(' ')[0]}
                      </div>
                    </div>
                    {onNavigateToTab && (
                      <button
                        onClick={() => onNavigateToTab('calculadora')}
                        className="px-2.5 py-1 rounded-lg bg-blue-700 text-white text-[11px] font-medium flex items-center gap-1 hover:bg-blue-800 transition-colors"
                      >
                        <span>Calculadora</span>
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                )}

                {/* Footer with Audio Listen button, Copy and Timestamp */}
                <div className="flex items-center justify-between gap-3 mt-1.5 pt-1 text-[10px] text-stone-400 dark:text-stone-400 select-none">
                  <div className="flex items-center gap-2">
                    {!isUser && (
                      <button
                        onClick={() => handlePlayVoice(msg.text, msg.id)}
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded transition-colors ${
                          isPlayingAudioId === msg.id
                            ? 'bg-emerald-600 text-white font-bold'
                            : 'hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300'
                        }`}
                        title="Ouvir áudio como mensagem de voz no WhatsApp"
                      >
                        {isPlayingAudioId === msg.id ? (
                          <>
                            <Pause className="w-3 h-3 animate-pulse" />
                            <span>Pausar Áudio</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3" />
                            <span>Ouvir Barista</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      onClick={() => handleCopyMessage(msg.text, msg.id)}
                      className="hover:text-stone-600 dark:hover:text-stone-200 transition-colors"
                      title="Copiar texto"
                    >
                      {copiedMessageId === msg.id ? '✓ Copiado' : <Copy className="w-3 h-3" />}
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <span>{msg.timestamp}</span>
                    {isUser && (
                      <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb] inline-block" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Typing indicator bubble */}
        {isTyping && (
          <div className="flex items-start">
            <div className="px-4 py-3 bg-white dark:bg-[#202c33] rounded-2xl rounded-tl-xs shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#075E54] dark:bg-emerald-400 animate-bounce" />
              <span className="w-2 h-2 rounded-full bg-[#075E54] dark:bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 rounded-full bg-[#075E54] dark:bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px] text-stone-400 ml-1.5 italic">Barista Seba preparando a resposta...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div className="bg-[#f0f2f5] dark:bg-[#202c33] px-3 py-2 border-t border-stone-200 dark:border-stone-800 overflow-x-auto">
        <div className="flex gap-1.5 min-w-max">
          {filteredQuickPrompts.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSendMessage(item.prompt)}
              className="px-3 py-1.5 rounded-full bg-white dark:bg-stone-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-stone-700 dark:text-stone-200 border border-stone-200 dark:border-stone-700 text-xs font-medium transition-colors flex items-center gap-1 shadow-2xs"
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* WhatsApp Input Bar */}
      <div className="bg-[#f0f2f5] dark:bg-[#202c33] px-3 py-2 sm:px-4 sm:py-3 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2">
        {/* Emoji & Attach mock icons */}
        <button
          onClick={() => setInputMessage((prev) => prev + ' ☕ ')}
          className="p-2 text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200 rounded-full hover:bg-stone-200/60 dark:hover:bg-stone-700 transition-colors"
          title="Adicionar café"
        >
          <Coffee className="w-5 h-5" />
        </button>

        {/* Input field */}
        <input
          type="text"
          id="whatsapp-chat-input"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Mensagem em português sobre o São Seba Café..."
          className="flex-1 px-4 py-2.5 rounded-full bg-white dark:bg-[#2a3942] text-stone-900 dark:text-stone-100 text-xs sm:text-sm border border-stone-200 dark:border-stone-700 focus:outline-none focus:ring-2 focus:ring-[#075E54]"
        />

        {/* Voice recording simulator button */}
        <button
          onClick={handleSimulateVoiceSend}
          className={`p-2.5 rounded-full transition-colors ${
            isRecording
              ? 'bg-rose-600 text-white animate-pulse'
              : 'text-stone-500 hover:text-stone-700 dark:text-stone-400 dark:hover:text-stone-200 hover:bg-stone-200/60 dark:hover:bg-stone-700'
          }`}
          title={isRecording ? 'Clique para enviar mensagem de voz' : 'Gravar áudio simulado para o Barista'}
        >
          {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        {/* Send Button */}
        <button
          id="btn-send-whatsapp-msg"
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim() || isTyping}
          className="p-2.5 rounded-full bg-[#075E54] dark:bg-[#00a884] hover:bg-[#064e46] active:scale-95 disabled:opacity-40 disabled:pointer-events-none text-white shadow-xs transition-all"
          title="Enviar mensagem"
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
};
