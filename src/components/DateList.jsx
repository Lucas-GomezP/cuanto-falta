// src/components/DateList.tsx
import { useState } from 'react';

export default function DateList({ fechas }) {
  const [busqueda, setBusqueda] = useState('');
  const [mostrarVencidos, setMostrarVencidos] = useState(false);

  const now = new Date();

  const fechasFiltradas = fechas.filter((fecha) => {
    const targetDate = new Date(
      fecha.data.anio, 
      fecha.data.mes - 1, 
      fecha.data.dia, 
      fecha.data.hora, 
      fecha.data.minuto, 
      fecha.data.segundo
    );
    const yaPaso = targetDate.getTime() - now.getTime() <= 0;

    const coincideBusqueda = fecha.data.titulo.toLowerCase().includes(busqueda.toLowerCase());

    if (!coincideBusqueda) return false;
    if (!mostrarVencidos && yaPaso) return false;

    return true;
  });

  return (
    <div className="space-y-8 w-full">
      
      <div className="flex flex-col md:flex-row gap-4 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl items-center justify-between shadow-lg">
        
        <div className="relative w-full md:w-1/2">
          <input 
            type="text" 
            placeholder="Buscar evento..." 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-700 text-zinc-300 px-4 py-2 rounded-xl focus:outline-none focus:border-lime-400 focus:ring-1 focus:ring-lime-400 transition-colors font-mono text-sm"
          />
          {busqueda && (
            <button 
              onClick={() => setBusqueda('')}
              className="absolute right-3 top-2.5 text-zinc-500 hover:text-lime-400 font-bold"
            >
              ✕
            </button>
          )}
        </div>

        <button
          onClick={() => setMostrarVencidos(!mostrarVencidos)}
          className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all duration-300 w-full md:w-auto ${
            mostrarVencidos 
              ? 'bg-lime-400/10 border-lime-400 text-lime-400' 
              : 'bg-zinc-950 border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300'
          }`}
        >
          {mostrarVencidos ? '👁 Ocultar Vencidos' : '⊘ Mostrar Vencidos'}
        </button>
      </div>

      {fechasFiltradas.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {fechasFiltradas.map((fecha) => {
            const targetDate = new Date(fecha.data.anio, fecha.data.mes - 1, fecha.data.dia, fecha.data.hora, fecha.data.minuto, fecha.data.segundo);
            const isExpired = targetDate.getTime() - now.getTime() <= 0;

            return (
              <a 
                key={fecha.slug}
                href={`/fechas/${fecha.slug}`} 
                className={`group relative block p-1 rounded-2xl bg-zinc-900 border transition-all duration-300 overflow-hidden ${
                  isExpired ? 'border-zinc-800 opacity-60 hover:opacity-100 grayscale hover:grayscale-0' : 'border-zinc-800 hover:border-lime-400/50'
                }`}
              >
                <div className={`absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity ${
                  isExpired ? 'from-red-500/5 to-transparent' : 'from-lime-400/5 to-transparent'
                }`}></div>
                
                <div className="relative p-6 flex flex-col h-full justify-between space-y-8">
                  <div className="flex justify-between items-start">
                    <h2 className={`text-2xl font-bold uppercase italic leading-none transition-colors ${
                      isExpired ? 'group-hover:text-red-400 text-zinc-500' : 'group-hover:text-lime-400 text-zinc-100'
                    }`}>
                      {fecha.data.titulo}
                    </h2>
                    {isExpired && (
                      <span className="text-[9px] uppercase tracking-widest text-red-400 border border-red-400/30 px-2 py-1 rounded-full bg-red-400/10">
                        Finalizado
                      </span>
                    )}
                  </div>

                  <div className="flex items-end justify-between">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Fecha Objetivo</p>
                      <p className="font-mono text-zinc-300">
                        {String(fecha.data.dia).padStart(2, '0')}.
                        {String(fecha.data.mes).padStart(2, '0')}.
                        {fecha.data.anio}
                      </p>
                    </div>
                    
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tighter transition-colors ${
                      isExpired 
                        ? 'bg-zinc-800 text-zinc-500 group-hover:bg-red-400 group-hover:text-black' 
                        : 'bg-zinc-800 text-zinc-400 group-hover:bg-lime-400 group-hover:text-black'
                    }`}>
                      Ver Detalles
                    </span>
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed border-zinc-800 rounded-3xl">
          <p className="text-zinc-600 font-mono">No se encontraron eventos con esos parámetros.</p>
        </div>
      )}
    </div>
  );
}