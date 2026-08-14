import React from 'react';
import { CoffeeProfile } from '../types';
import { Flame, Waves, MapPin, Sparkles, Droplets, Thermometer, MessageCircle } from 'lucide-react';

interface CoffeeCardProps {
  coffee: CoffeeProfile;
  onAskBot: (prompt: string) => void;
  onSelect?: (coffee: CoffeeProfile) => void;
}

export const CoffeeCard: React.FC<CoffeeCardProps> = ({ coffee, onAskBot, onSelect }) => {
  return (
    <div
      id={`coffee-card-${coffee.id}`}
      className="bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
    >
      {/* Header with Coastal Color Band */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200/60 dark:border-amber-900/40">
            <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{coffee.beach}</span>
          </div>

          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
            Torra {coffee.roastLevel}
          </span>
        </div>

        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
          {coffee.name}
        </h3>
        <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 italic line-clamp-2">
          "{coffee.tagline}"
        </p>
      </div>

      {/* Sensory Notes Badges */}
      <div className="px-5 py-2">
        <div className="text-xs font-medium text-stone-400 dark:text-stone-500 uppercase tracking-wider mb-1.5 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-500" />
          <span>Notas Sensoriais</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {coffee.sensoryNotes.map((note, idx) => (
            <span
              key={idx}
              className="text-xs px-2.5 py-1 rounded-lg bg-stone-50 dark:bg-stone-800/80 text-stone-700 dark:text-stone-200 border border-stone-200/80 dark:border-stone-700"
            >
              {note}
            </span>
          ))}
        </div>
      </div>

      {/* Coffee Attributes Bar */}
      <div className="px-5 py-3 grid grid-cols-3 gap-2 bg-stone-50/70 dark:bg-stone-800/40 border-y border-stone-100 dark:border-stone-800 my-2 text-xs">
        <div>
          <span className="text-stone-400 block text-[10px]">Acidez</span>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i <= coffee.acidity ? 'bg-amber-500' : 'bg-stone-200 dark:bg-stone-700'
                }`}
              />
            ))}
          </div>
        </div>
        <div>
          <span className="text-stone-400 block text-[10px]">Corpo</span>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i <= coffee.body ? 'bg-amber-600' : 'bg-stone-200 dark:bg-stone-700'
                }`}
              />
            ))}
          </div>
        </div>
        <div>
          <span className="text-stone-400 block text-[10px]">Doçura</span>
          <div className="flex gap-0.5 mt-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i <= coffee.sweetness ? 'bg-amber-400' : 'bg-stone-200 dark:bg-stone-700'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Details snippet */}
      <div className="px-5 py-2 space-y-2 text-xs text-stone-600 dark:text-stone-300">
        <div className="flex items-center justify-between">
          <span className="text-stone-400 flex items-center gap-1">
            <Thermometer className="w-3.5 h-3.5 text-rose-500" /> Temp. Água:
          </span>
          <span className="font-semibold text-stone-700 dark:text-stone-200">{coffee.waterTemp.split(' ')[0]}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-stone-400 flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-blue-500" /> Proporção:
          </span>
          <span className="font-semibold text-stone-700 dark:text-stone-200">{coffee.brewRatio.split(' ')[0]}</span>
        </div>

        <div className="pt-1">
          <span className="text-stone-400 block text-[11px] mb-1">Harmonização destaque:</span>
          <span className="text-amber-800 dark:text-amber-300 font-medium bg-amber-50/80 dark:bg-amber-950/40 px-2 py-1 rounded-md block border border-amber-200/50 dark:border-amber-900/30">
            🥐 {coffee.pairings[0]?.name}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 pt-3 flex gap-2">
        <button
          id={`btn-ask-bot-${coffee.id}`}
          onClick={() =>
            onAskBot(
              `Olá! Me conta mais sobre o café *${coffee.name}* da *${coffee.beach}*? Qual o melhor momento para tomar e como preparar com temperatura perfeita?`
            )
          }
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white text-xs font-semibold shadow-sm transition-all"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Perguntar no WhatsApp</span>
        </button>

        {onSelect && (
          <button
            onClick={() => onSelect(coffee)}
            className="px-3 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 text-xs font-medium transition-colors"
            title="Ver detalhes completos"
          >
            Detalhes
          </button>
        )}
      </div>
    </div>
  );
};
