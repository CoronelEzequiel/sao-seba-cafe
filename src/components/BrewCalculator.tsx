import React, { useState, useEffect } from 'react';
import { SÃO_SEBA_BREW_METHODS, SÃO_SEBA_COFFEES } from '../data/coffeeCatalog';
import { BrewMethod } from '../types';
import { Thermometer, Droplets, Clock, Play, Pause, RotateCcw, Sparkles, MessageCircle, Info, Flame, AlertCircle } from 'lucide-react';

interface BrewCalculatorProps {
  onAskBot: (prompt: string) => void;
}

export const BrewCalculator: React.FC<BrewCalculatorProps> = ({ onAskBot }) => {
  const [selectedMethodId, setSelectedMethodId] = useState<string>('v60');
  const [coffeeGrams, setCoffeeGrams] = useState<number>(20);
  const [ratioMultiplier, setRatioMultiplier] = useState<number>(15);

  // Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);

  const currentMethod = SÃO_SEBA_BREW_METHODS.find((m) => m.id === selectedMethodId) || SÃO_SEBA_BREW_METHODS[0];

  // Calculate required water
  const totalWaterGrams = Math.round(coffeeGrams * ratioMultiplier);

  // Suggested São Seba Coffees for this method
  const matchedCoffees = SÃO_SEBA_COFFEES.filter((c) =>
    c.recommendedBrewMethods.includes(selectedMethodId)
  );

  // Timer tick
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const remainingSecs = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${remainingSecs.toString().padStart(2, '0')}`;
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(0);
  };

  return (
    <div className="space-y-6">
      {/* Title & Introduction */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-200 dark:border-amber-900">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ferramenta do Barista Caiçara</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 mb-2">
            Calculadora de Proporção & Guia de Temperatura
          </h2>
          <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
            A temperatura da água e a proporção exata de café e água são os dois segredos sagrados para extrair a máxima doçura dos grãos do São Seba Café sem queimar nem amargar.
          </p>
        </div>
      </div>

      {/* Methods Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {SÃO_SEBA_BREW_METHODS.map((method) => {
          const isSelected = method.id === selectedMethodId;
          return (
            <button
              key={method.id}
              id={`method-btn-${method.id}`}
              onClick={() => {
                setSelectedMethodId(method.id);
                // Adjust default ratio for cold brew or espresso
                if (method.id === 'cold-brew') setRatioMultiplier(8);
                else if (method.id === 'espresso') setRatioMultiplier(2);
                else if (method.id === 'french-press') setRatioMultiplier(14);
                else setRatioMultiplier(15);
              }}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-amber-800 text-white border-amber-700 shadow-md ring-2 ring-amber-500/50'
                  : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:border-amber-400'
              }`}
            >
              <div>
                <span className="text-xl mb-2 block">
                  {method.id === 'v60' && '☕'}
                  {method.id === 'french-press' && '🫖'}
                  {method.id === 'aeropress' && '⚡'}
                  {method.id === 'cold-brew' && '🧊'}
                  {method.id === 'moka' && '🔥'}
                  {method.id === 'espresso' && '🎯'}
                </span>
                <div className="font-bold text-xs sm:text-sm leading-tight mb-1">{method.name.split('/')[0]}</div>
              </div>
              <div
                className={`text-[11px] mt-2 font-medium ${
                  isSelected ? 'text-amber-200' : 'text-stone-400'
                }`}
              >
                {method.waterTemp.split(' ')[0]}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Calculator & Live Parameters Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Dosage Slider & Ratio */}
        <div className="lg:col-span-2 bg-white dark:bg-stone-900 rounded-3xl p-6 sm:p-8 border border-stone-200 dark:border-stone-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 dark:border-stone-800 pb-4">
            <div>
              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {currentMethod.name}
              </h3>
              <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">{currentMethod.subtitle}</p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900">
              Tempo: {currentMethod.totalTime}
            </span>
          </div>

          {/* Golden Temperature Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-rose-50 to-amber-50 dark:from-rose-950/30 dark:to-amber-950/30 border border-rose-200/60 dark:border-rose-900/40">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500 text-white shadow-xs">
                <Thermometer className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-semibold text-rose-900 dark:text-rose-300 uppercase tracking-wider">
                  Temperatura Recomendada da Água
                </div>
                <div className="text-2xl font-black text-rose-700 dark:text-rose-400 mt-0.5">
                  {currentMethod.waterTemp}
                </div>
                <p className="text-xs text-stone-600 dark:text-stone-300 mt-1.5 leading-relaxed">
                  <strong>Dica de Ouro do Barista:</strong> {currentMethod.baristaTip}
                </p>
              </div>
            </div>
          </div>

          {/* Grams & Ratio Interactive Adjusters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-stone-50 dark:bg-stone-800/40 p-5 rounded-2xl border border-stone-200/70 dark:border-stone-700/60">
            {/* Coffee grams slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label htmlFor="slider-coffee-grams" className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Quantidade de Café (Gramas)
                </label>
                <span className="text-base font-black text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 rounded-lg">
                  {coffeeGrams}g
                </span>
              </div>
              <input
                type="range"
                id="slider-coffee-grams"
                min="10"
                max="60"
                step="1"
                value={coffeeGrams}
                onChange={(e) => setCoffeeGrams(Number(e.target.value))}
                className="w-full h-2 bg-stone-200 dark:bg-stone-700 rounded-lg appearance-none cursor-pointer accent-amber-700"
              />
              <div className="flex justify-between text-[11px] text-stone-400">
                <span>10g (1 xícara pequena)</span>
                <span>20g (Caneca padrão)</span>
                <span>40g+ (Garrafa)</span>
              </div>
            </div>

            {/* Ratio selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Proporção Café : Água (Ratio)
                </label>
                <span className="text-base font-black text-stone-800 dark:text-stone-200 bg-stone-200 dark:bg-stone-700 px-2.5 py-0.5 rounded-lg">
                  1:{ratioMultiplier}
                </span>
              </div>
              <div className="flex gap-1.5">
                {[10, 12, 14, 15, 16, 18].map((ratio) => (
                  <button
                    key={ratio}
                    onClick={() => setRatioMultiplier(ratio)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      ratioMultiplier === ratio
                        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
                        : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
                    }`}
                  >
                    1:{ratio}
                  </button>
                ))}
              </div>
              <div className="text-[11px] text-stone-400 text-right">
                {ratioMultiplier <= 12 ? 'Mais intenso & encorpado' : ratioMultiplier >= 16 ? 'Mais leve & floral' : 'Equilíbrio padrão'}
              </div>
            </div>
          </div>

          {/* Quick Result Totals Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50">
              <span className="text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 block">Pó de Café</span>
              <span className="text-xl font-black text-amber-900 dark:text-amber-200">{coffeeGrams}g</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50">
              <span className="text-[10px] uppercase font-bold text-blue-700 dark:text-blue-400 block">Água Total</span>
              <span className="text-xl font-black text-blue-900 dark:text-blue-200">{totalWaterGrams}ml</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
              <span className="text-[10px] uppercase font-bold text-stone-600 dark:text-stone-400 block">Moagem</span>
              <span className="text-xs font-bold text-stone-900 dark:text-stone-100 block truncate mt-1">
                {currentMethod.grindSize.split(' ')[0]}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50">
              <span className="text-[10px] uppercase font-bold text-emerald-700 dark:text-emerald-400 block">Rendimento</span>
              <span className="text-xl font-black text-emerald-900 dark:text-emerald-200">
                ~{Math.max(1, Math.round(totalWaterGrams / 150))} xícaras
              </span>
            </div>
          </div>

          {/* Step-by-Step Instructions */}
          <div>
            <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100 mb-3">
              Passo a Passo de Extração ({currentMethod.name})
            </h4>
            <div className="space-y-2.5">
              {currentMethod.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200/80 dark:border-stone-700/60 flex items-start gap-3 text-xs"
                >
                  <span className="px-2 py-1 rounded-md bg-stone-200 dark:bg-stone-700 font-mono font-bold text-stone-700 dark:text-stone-300 whitespace-nowrap">
                    {step.time}
                  </span>
                  <div>
                    <strong className="text-stone-900 dark:text-stone-100 block mb-0.5">{step.title}</strong>
                    <p className="text-stone-600 dark:text-stone-400 leading-relaxed">{step.instruction}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Stopwatch & Matched Coffees */}
        <div className="space-y-6">
          {/* Barista Stopwatch Timer Card */}
          <div className="bg-stone-900 text-white rounded-3xl p-6 border border-stone-800 shadow-md text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-800 text-amber-400 text-xs font-semibold mb-4">
              <Clock className="w-3.5 h-3.5" />
              <span>Cronômetro de Extração</span>
            </div>

            <div className="text-5xl font-mono font-bold text-amber-400 tracking-wider my-3">
              {formatTimer(timerSeconds)}
            </div>

            <div className="text-xs text-stone-400 mb-5">
              Tempo alvo para este método: <strong className="text-white">{currentMethod.totalTime}</strong>
            </div>

            <div className="flex gap-2 justify-center">
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className={`flex-1 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  isTimerRunning
                    ? 'bg-amber-600 hover:bg-amber-700 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {isTimerRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pausar</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{timerSeconds > 0 ? 'Continuar' : 'Iniciar Preparo'}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleResetTimer}
                className="p-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors"
                title="Zerar Cronômetro"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Coffees That Shine in This Method */}
          <div className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4">
            <h4 className="font-bold text-sm text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <span>☕</span>
              <span>Cafés de São Seba que brilham neste método:</span>
            </h4>

            <div className="space-y-2.5">
              {matchedCoffees.map((coffee) => (
                <div
                  key={coffee.id}
                  className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60 flex items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="font-bold text-stone-800 dark:text-stone-200">{coffee.name}</div>
                    <div className="text-stone-500 text-[11px]">{coffee.beach} • Torra {coffee.roastLevel}</div>
                  </div>
                  <button
                    onClick={() =>
                      onAskBot(
                        `Como preparar o café *${coffee.name}* no método *${currentMethod.name}* com ${coffeeGrams}g para ${totalWaterGrams}ml de água?`
                      )
                    }
                    className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors"
                    title="Pedir dica no WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Ask Prompt Button */}
            <button
              onClick={() =>
                onAskBot(
                  `Olá Barista! Como você recomenda preparar o método *${currentMethod.name}* usando ${coffeeGrams}g de café, água a ${currentMethod.waterTemp.split(' ')[0]} e ${totalWaterGrams}ml? Me dê os melhores segredos de barista!`
                )
              }
              className="w-full py-2.5 px-4 rounded-xl border border-emerald-600 dark:border-emerald-500 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Pedir Guia Completo no WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
