import React, { useState } from 'react';
import { SÃO_SEBA_COFFEES } from '../data/coffeeCatalog';
import { CoffeeCard } from './CoffeeCard';
import { CoffeeProfile } from '../types';
import { Search, Sparkles, MapPin, Coffee, X, Thermometer, Droplets, Utensils, CheckCircle2 } from 'lucide-react';

interface CoffeeCatalogViewProps {
  onAskBot: (prompt: string) => void;
}

export const CoffeeCatalogView: React.FC<CoffeeCatalogViewProps> = ({ onAskBot }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRoast, setSelectedRoast] = useState<string>('all');
  const [selectedCoffeeDetail, setSelectedCoffeeDetail] = useState<CoffeeProfile | null>(null);

  const filteredCoffees = SÃO_SEBA_COFFEES.filter((coffee) => {
    const matchesSearch =
      coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.beach.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coffee.sensoryNotes.some((n) => n.toLowerCase().includes(searchTerm.toLowerCase())) ||
      coffee.idealMoment.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRoast = selectedRoast === 'all' || coffee.roastLevel === selectedRoast;

    return matchesSearch && matchesRoast;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-400/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>São Sebastião • Litoral Norte de SP</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            Coleção Praias do São Seba Café
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed">
            Cada praia tem sua alma, sua energia e seu café exclusivo. De Maresias a Ilhabela, descubra os terroirs, torras artesanais e harmonizações perfeitas com a brisa do mar.
          </p>
        </div>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="coffee-search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por praia, notas sensoriais (cacau, caramelo, pêssego)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-stone-800 dark:text-stone-100 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Roast level selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <span className="text-xs font-medium text-stone-500 mr-1 hidden lg:inline">Torra:</span>
          {['all', 'Clara', 'Média-Clara', 'Média', 'Média-Escura'].map((roast) => (
            <button
              key={roast}
              onClick={() => setSelectedRoast(roast)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                selectedRoast === roast
                  ? 'bg-amber-800 text-white shadow-xs'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
              }`}
            >
              {roast === 'all' ? 'Todas as Torras' : roast}
            </button>
          ))}
        </div>
      </div>

      {/* Coffee Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {filteredCoffees.map((coffee) => (
          <CoffeeCard
            key={coffee.id}
            coffee={coffee}
            onAskBot={onAskBot}
            onSelect={(c) => setSelectedCoffeeDetail(c)}
          />
        ))}
      </div>

      {filteredCoffees.length === 0 && (
        <div className="p-12 text-center bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800">
          <Coffee className="w-10 h-10 text-stone-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-stone-800 dark:text-stone-200 mb-1">
            Nenhum café encontrado
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto mb-4">
            Tente buscar por outro termo ou selecione todas as torras para explorar nosso cardápio completo.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedRoast('all');
            }}
            className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white rounded-xl text-xs font-medium"
          >
            Limpar Filtros
          </button>
        </div>
      )}

      {/* Coffee Details Modal */}
      {selectedCoffeeDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-stone-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200 dark:border-stone-800 shadow-2xl p-6 sm:p-8 relative">
            <button
              onClick={() => setSelectedCoffeeDetail(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedCoffeeDetail.beach}</span>
              </div>
              <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100">
                {selectedCoffeeDetail.name}
              </h2>
              <p className="text-sm text-stone-500 italic mt-1">{selectedCoffeeDetail.tagline}</p>
            </div>

            {/* Description & Vibe */}
            <div className="space-y-4 mb-6 text-sm text-stone-700 dark:text-stone-300">
              <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200/50 dark:border-amber-900/30">
                <h4 className="font-semibold text-amber-900 dark:text-amber-200 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  Vibe da Praia & Conceito
                </h4>
                <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                  {selectedCoffeeDetail.beachVibe}
                </p>
                <p className="text-xs text-stone-700 dark:text-stone-200 mt-2 font-medium">
                  {selectedCoffeeDetail.description}
                </p>
              </div>

              {/* Terroir & Specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60">
                  <span className="text-stone-400 block">Altitude</span>
                  <span className="font-semibold text-stone-800 dark:text-stone-200">{selectedCoffeeDetail.altitude}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60">
                  <span className="text-stone-400 block">Variedade</span>
                  <span className="font-semibold text-stone-800 dark:text-stone-200">{selectedCoffeeDetail.variety}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60">
                  <span className="text-stone-400 block">Processo</span>
                  <span className="font-semibold text-stone-800 dark:text-stone-200">{selectedCoffeeDetail.process}</span>
                </div>
                <div className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 border border-stone-200/70 dark:border-stone-700/60">
                  <span className="text-stone-400 block">Origem</span>
                  <span className="font-semibold text-stone-800 dark:text-stone-200">{selectedCoffeeDetail.origin}</span>
                </div>
              </div>

              {/* Pairings */}
              <div>
                <h4 className="font-semibold text-stone-900 dark:text-stone-100 mb-2 flex items-center gap-1.5">
                  <Utensils className="w-4 h-4 text-amber-600" />
                  Harmonizações Sugeridas (Quitutes & Sabores)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {selectedCoffeeDetail.pairings.map((p, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-stone-50 dark:bg-stone-800/40 border border-stone-200/80 dark:border-stone-700 text-xs"
                    >
                      <div className="font-semibold text-amber-800 dark:text-amber-300 mb-0.5">{p.name}</div>
                      <div className="text-stone-500 dark:text-stone-400 text-[11px] leading-tight">{p.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brewing Parameters */}
              <div className="p-4 rounded-2xl bg-stone-100 dark:bg-stone-800/80 space-y-2 text-xs">
                <div className="font-semibold text-stone-800 dark:text-stone-200 mb-1 flex items-center gap-1.5">
                  <Thermometer className="w-4 h-4 text-rose-500" />
                  Dicas do Barista para Extração Perfeita
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-stone-600 dark:text-stone-300">
                  <div>
                    <span className="font-medium text-stone-800 dark:text-stone-200">🌡️ Temperatura da Água: </span>
                    {selectedCoffeeDetail.waterTemp}
                  </div>
                  <div>
                    <span className="font-medium text-stone-800 dark:text-stone-200">⚖️ Proporção Ideal: </span>
                    {selectedCoffeeDetail.brewRatio}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Footer */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => {
                  const query = `Olá! Quero tirar dúvidas sobre o café *${selectedCoffeeDetail.name}* da *${selectedCoffeeDetail.beach}*. Como extrair o melhor sabor dele?`;
                  setSelectedCoffeeDetail(null);
                  onAskBot(query);
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Perguntar no Bot de WhatsApp</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
