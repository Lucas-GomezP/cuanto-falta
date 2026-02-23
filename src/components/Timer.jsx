import { useState, useEffect } from "react"

export default function Timer({ anio, mes, dia, hora, minuto, segundo }) {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const target = new Date(anio, mes - 1, dia, hora, minuto, segundo);

    const calculate = () => {
      const now = new Date();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setIsExpired(true);
        setTimeLeft({ dias: 0, horas: 0, minutos: 0, segundos: 0 });
        return;
      }

      setIsExpired(false);
      setTimeLeft({
        dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
        horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutos: Math.floor((diff / 1000 / 60) % 60),
        segundos: Math.floor((diff / 1000) % 60),
      });
    };

    calculate();
    const id = setInterval(calculate, 1000);
    return () => clearInterval(id);
  }, [anio, mes, dia, hora, minuto, segundo]);

  const TimeUnit = ({ value, label }) => (
    <div className="flex flex-col items-center group cursor-default">
      <div className="relative overflow-hidden bg-zinc-900 border-2 border-zinc-800 px-4 py-6 md:px-8 md:py-10 rounded-2xl group-hover:border-lime-400 transition-all duration-300 shadow-2xl">
        <div className="absolute inset-0 bg-lime-400/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <span className="text-5xl md:text-7xl font-mono font-bold text-lime-400 drop-shadow-[0_0_15px_rgba(163,230,53,0.3)]">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-3 text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-zinc-500 group-hover:text-zinc-300">
        {label}
      </span>
    </div>
  );

  // Renderizado condicional si la fecha ya pasó
  if (isExpired) {
    return (
      <div className="w-full py-12 px-6 bg-lime-400/10 border-2 border-dashed border-lime-400/50 rounded-3xl animate-in fade-in zoom-in duration-500">
        <div className="flex flex-col items-center text-center space-y-4">
          {/* <span className="text-6xl">✨</span> */}
          <img src="/op.png" alt="one piece jolly roger" className="max-w-24" />
          <h2 className="text-3xl md:text-4xl font-black text-lime-400 uppercase italic tracking-tighter">
            ¡Ya pasó!
          </h2>
          <p className="text-zinc-300 text-lg md:text-xl font-medium max-w-md">
            Pero nunca es tarde para celebrar... <br/> 
            <span className="text-white underline decoration-lime-400">¡Seguilo viviendo!</span>
          </p>
          <div className="pt-4">
            <button 
              onClick={() => window.location.href = '/'}
              className="px-6 py-2 cursor-pointer bg-lime-400 text-black font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors rounded-full"
            >
              Buscar otra fecha
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center gap-4 md:gap-8 w-full">
      <TimeUnit value={timeLeft.dias} label="Días" />
      <div className="flex gap-4">
        <TimeUnit value={timeLeft.horas} label="Horas" />
        <TimeUnit value={timeLeft.minutos} label="Minutos" />
        <TimeUnit value={timeLeft.segundos} label="Segundos" />
      </div>
    </div>
  );
}