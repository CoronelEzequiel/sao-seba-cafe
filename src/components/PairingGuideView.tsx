import React, { useState } from 'react';
import { SÃO_SEBA_COFFEES } from '../data/coffeeCatalog';
import { Sparkles, Utensils, MessageCircle, Heart, Sun, Waves, Moon, Coffee } from 'lucide-react';

interface PairingGuideViewProps {
  onAskBot: (prompt: string) => void;
}

export const PairingGuideView: React.FC<PairingGuideViewProps> = ({ onAskBot }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | 'Doce' | 'Salgado' | 'Queijo' | 'Fruta'>('Todos');
  const [selectedVibe, setSelectedVibe] = useState<string>('all');

  const vibes = [
    { id: 'all', label: 'Todos os Momentos', icon: Coffee },
    { id: 'surf', label: 'Pós-Surf & Energia', icon: Waves },
    { id: 'brunch', label: 'Brunch & Manhã', icon: Sun },
    { id: 'sunset', label: 'Pôr do Sol', icon: Moon },
  ];

  const filteredCoffees = SÃO_SEBA_COFFEES.filter((c) => {
    if (selectedVibe === 'surf') return c.id === 'maresias' || c.id === 'pauba';
    if (selectedVibe === 'brunch') return c.id === 'juquehy' || c.id === 'camburi' || c.id === 'toque-toque';
    if (selectedVibe === 'sunset') return c.id === 'boicucanga' || c.id === 'ilhabela' || c.id === 'barra-do-sahy';
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-rose-950 text-white rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-sm relative overflow-hidden">
        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-400/30">
            <Utensils className="w-3.5 h-3.5" />
            <span>Harmonização Gastronômica Caiçara</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            Com o que combinar cada café de São Seba?
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed">
            Descubra as combinações perfeitas entre notas de torra, acidez e doçura com bolos caseiros, queijos artesanais, pão de queijo da canastra e frutas tropicais do litoral.
          </p>
        </div>
      </div>

      {/* Vibe / Moment Selector */}
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-xs font-semibold text-stone-400 mr-2">Momento:</span>
        {vibes.map((v) => {
          const Icon = v.icon;
          return (
            <button
              key={v.id}
              onClick={() => setSelectedVibe(v.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                selectedVibe === v.id
                  ? 'bg-amber-800 text-white shadow-sm'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-amber-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{v.label}</span>
            </button>
          );
        })}
      </div>

      {/* Food Category Pills */}
      <div className="flex gap-2 border-b border-stone-200 dark:border-stone-800 pb-3 overflow-x-auto">
        {(['Todos', 'Doce', 'Salgado', 'Queijo', 'Fruta'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              selectedCategory === cat
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold'
                : 'text-stone-500 hover:text-stone-900 dark:hover:text-stone-100'
            }`}
          >
            {cat === 'Todos' ? 'Todas as Categorias' : `Quitutes: ${cat}`}
          </button>
        ))}
      </div>

      {/* Pairing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredCoffees.map((coffee) => {
          const filteredPairings =
            selectedCategory === 'Todos'
              ? coffee.pairings
              : coffee.pairings.filter((p) => p.category === selectedCategory);

          if (filteredPairings.length === 0) return null;

          return (
            <div
              key={coffee.id}
              className="bg-white dark:bg-stone-900 rounded-3xl p-6 border border-stone-200 dark:border-stone-800 shadow-sm space-y-4"
            >
              {/* Coffee info bar */}
              <div className="flex items-start justify-between gap-3 border-b border-stone-100 dark:border-stone-800 pb-3">
                <div>
                  <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                    {coffee.beach}
                  </span>
                  <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">{coffee.name}</h3>
                  <div className="text-xs text-stone-500 mt-0.5">
                    Torra {coffee.roastLevel} • Notas: {coffee.sensoryNotes.slice(0, 3).join(', ')}
                  </div>
                </div>

                <button
                  onClick={() =>
                    onAskBot(
                      `Quais os melhores quitutes e sobremesas para combinar com o café *${coffee.name}* da praia *${coffee.beach}*? Me dê ideias para um lanche caiçara inesquecível!`
                    )
                  }
                  className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors shrink-0"
                  title="Perguntar harmonização no WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>

              {/* Ideal moment */}
              <div className="text-xs text-stone-600 dark:text-stone-300 bg-amber-50/50 dark:bg-amber-950/20 p-3 rounded-xl border border-amber-200/40 dark:border-amber-900/30">
                <strong className="text-amber-900 dark:text-amber-200">☀️ Momento Ideal: </strong>
                {coffee.idealMoment}
              </div>

              {/* Specific food pairings list */}
              <div className="space-y-2">
                <span className="text-[11px] uppercase font-bold text-stone-400 block tracking-wider">
                  Combinações Recomendadas:
                </span>
                {filteredPairings.map((pairing, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/70 dark:border-stone-700/60 flex items-start justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-stone-900 dark:text-stone-100 block">
                        {pairing.category === 'Doce' && '🍰 '}
                        {pairing.category === 'Salgado' && '🥐 '}
                        {pairing.category === 'Queijo' && '🧀 '}
                        {pairing.category === 'Fruta' && '🍍 '}
                        {pairing.name}
                      </span>
                      <p className="text-stone-500 dark:text-stone-400 text-[11px] mt-0.5">
                        {pairing.description}
                      </p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-stone-200 dark:bg-stone-700 font-medium text-stone-700 dark:text-stone-300 shrink-0">
                      {pairing.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
