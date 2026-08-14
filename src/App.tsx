import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WhatsAppChat } from './components/WhatsAppChat';
import { CoffeeCatalogView } from './components/CoffeeCatalogView';
import { BrewCalculator } from './components/BrewCalculator';
import { PairingGuideView } from './components/PairingGuideView';
import { WhatsAppIntegrationGuide } from './components/WhatsAppIntegrationGuide';
import { SÃO_SEBA_COFFEES } from './data/coffeeCatalog';
import { Waves, Sparkles, MapPin, Coffee, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('chat');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [sharedPrompt, setSharedPrompt] = useState<string>('');

  // Sync dark mode class with HTML tag
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAskBotFromAnywhere = (prompt: string) => {
    setSharedPrompt(prompt);
    setActiveTab('chat');
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 font-sans transition-colors flex flex-col justify-between">
      <div>
        {/* Top Coastal Bar */}
        <div className="bg-amber-900 dark:bg-stone-900 text-amber-100 text-[11px] py-1.5 px-4 text-center border-b border-amber-950/40 dark:border-stone-800 flex items-center justify-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
          <span>
            Bot de WhatsApp Oficial em Português para o <strong>São Seba Café</strong> • São Sebastião, Litoral Norte SP
          </span>
        </div>

        {/* Global Navbar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />

        {/* Main Content Area */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {activeTab === 'chat' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* WhatsApp Simulator in the left / main area */}
              <div className="lg:col-span-8">
                <WhatsAppChat
                  initialPrompt={sharedPrompt}
                  onClearInitialPrompt={() => setSharedPrompt('')}
                  onNavigateToTab={(tab) => setActiveTab(tab)}
                />
              </div>

              {/* Sidebar: Beach Quick Picker & Info Card */}
              <div className="lg:col-span-4 space-y-6">
                {/* Brand & Bot Persona Card */}
                <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-amber-800 text-white flex items-center justify-center text-2xl font-black shadow-inner">
                      ☕
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-stone-900 dark:text-stone-100">
                        São Seba Café • Barista Bot
                      </h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Inteligência de Barista do Litoral Norte
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    Responde dúvidas sobre todos os cafés artesanais da marca, qual café combina com cada praia (Maresias, Juquehy, Camburi, Ilhabela...), combinações com quitutes caiçaras, temperatura da água e métodos de preparo!
                  </p>

                  <div className="pt-2 border-t border-stone-100 dark:border-stone-800 grid grid-cols-2 gap-2 text-center text-xs">
                    <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800">
                      <span className="text-[10px] uppercase font-semibold text-stone-400 block">Praias</span>
                      <strong className="text-amber-800 dark:text-amber-300 font-bold text-sm">8 Blends</strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800">
                      <span className="text-[10px] uppercase font-semibold text-stone-400 block">Idioma</span>
                      <strong className="text-emerald-700 dark:text-emerald-400 font-bold text-sm">Português</strong>
                    </div>
                  </div>
                </div>

                {/* Quick Beach Selector to ask the bot */}
                <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-stone-400">
                      Praias de São Sebastião
                    </h4>
                    <button
                      onClick={() => setActiveTab('catalogo')}
                      className="text-xs text-amber-700 dark:text-amber-400 font-semibold hover:underline"
                    >
                      Ver todas
                    </button>
                  </div>

                  <div className="space-y-2">
                    {SÃO_SEBA_COFFEES.slice(0, 5).map((coffee) => (
                      <button
                        key={coffee.id}
                        onClick={() =>
                          handleAskBotFromAnywhere(
                            `Qual o perfil do café *${coffee.name}* da *${coffee.beach}* e com o que você me recomenda harmonizar hoje?`
                          )
                        }
                        className="w-full p-2.5 rounded-xl bg-stone-50 dark:bg-stone-800/60 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-stone-200/70 dark:border-stone-700/60 text-left transition-colors flex items-center justify-between group"
                      >
                        <div>
                          <div className="font-bold text-xs text-stone-800 dark:text-stone-200 group-hover:text-amber-800 dark:group-hover:text-amber-300">
                            {coffee.beach}
                          </div>
                          <div className="text-[10px] text-stone-500">
                            {coffee.sensoryNotes[0]} & {coffee.sensoryNotes[1]}
                          </div>
                        </div>
                        <span className="text-xs text-stone-400 group-hover:text-amber-700 dark:group-hover:text-amber-400">
                          →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'catalogo' && (
            <CoffeeCatalogView onAskBot={handleAskBotFromAnywhere} />
          )}

          {activeTab === 'calculadora' && (
            <BrewCalculator onAskBot={handleAskBotFromAnywhere} />
          )}

          {activeTab === 'harmonizacoes' && (
            <PairingGuideView onAskBot={handleAskBotFromAnywhere} />
          )}

          {activeTab === 'integracao' && (
            <WhatsAppIntegrationGuide />
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-12 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 py-6 text-center text-xs text-stone-500 dark:text-stone-400 transition-colors">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-stone-800 dark:text-stone-200">São Seba Café</span>
            <span>• Torrefação Artesanal e Bot de WhatsApp</span>
          </div>
          <div className="flex items-center gap-4 text-stone-400">
            <span>São Sebastião • SP</span>
            <span>Maresias • Juquehy • Camburi • Ilhabela</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
