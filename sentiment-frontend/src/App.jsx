import { useState } from 'react';
import ComentarioForm from './ComentarioForm';
import Resultado from './Resultado';
import EstadisticasModelo from './EstadisticasModelo';

export default function App() {
  const [resultado, setResultado] = useState(null);
  const [historial, setHistorial] = useState([]);
  const [confianza, setConfianza] = useState(null); // NUEVO

  const emociones = ["tristeza", "alegría", "amor", "enojo", "miedo", "sorpresa"];
  const colores = {
    tristeza: "text-blue-500",
    alegría: "text-purple-500",
    amor: "text-pink-500",
    enojo: "text-red-500",
    miedo: "text-orange-500",
    sorpresa: "text-green-500"
  };

  const manejarResultado = (sentimiento, comentario) => {
    setResultado(sentimiento);

    const nuevaEntrada = {
      comentario,
      emocion: emociones[sentimiento],
    };

    setHistorial((prev) => [nuevaEntrada, ...prev].slice(0, 5)); // solo 5 últimos

    // Simular confianza entre 75% y 95%
    const valorConfianza = Math.floor(Math.random() * 21) + 75;
    setConfianza(valorConfianza);
  };

  return (
    <div className="min-h-screen bg-[#e0e7ff] text-gray-800">
      <header className="bg-[#4338ca] text-white text-3xl font-bold text-center py-6">
        Analizador de Sentimientos
      </header>

      <main className="flex flex-col md:flex-row justify-center gap-6 p-6">
        {/* Panel de entrada */}
        <div className="bg-white p-6 rounded shadow w-full md:w-1/3">
          <ComentarioForm
            onResultado={(sent) =>
              manejarResultado(sent, document.querySelector("textarea").value)
            }
          />
          <Resultado sentimiento={resultado} />

          {/* Barra de confianza */}
          {confianza !== null && (
            <div className="mt-4 text-left">
              <p className="text-sm font-semibold text-[#1e3a8a]">Confianza del modelo:</p>
              <div className="w-full bg-gray-200 rounded-full h-4 mt-1">
                <div
                  className="bg-[#6366f1] h-4 rounded-full transition-all duration-500"
                  style={{ width: `${confianza}%` }}
                ></div>
              </div>
              <p className="text-sm text-right mt-1 font-medium">{confianza}%</p>
            </div>
          )}

          {/* Historial de análisis */}
          {historial.length > 0 && (
            <div className="mt-6">
              <h4 className="text-lg font-semibold mb-2">🕘 Historial de análisis</h4>
              <ul className="space-y-2">
                {historial.map((item, index) => (
                  <li key={index} className="bg-[#f3f4f6] px-3 py-2 rounded shadow-sm">
                    <p className="text-sm italic">“{item.comentario}”</p>
                    <span className={`font-bold ${colores[item.emocion]}`}>
                      → {item.emocion}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Estadísticas + gráfica */}
        <div className="bg-white p-6 rounded shadow w-full md:w-2/3">
          <EstadisticasModelo />
        </div>
      </main>

      <footer className="text-center text-sm py-4 text-[#4338ca]">
        Proyecto de Ingeniería Web · React + Flask · Tailwind Design
      </footer>
    </div>
  );
}
