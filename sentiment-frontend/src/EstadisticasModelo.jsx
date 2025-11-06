import { useEffect, useState } from "react";
import GraficaSentimientos from './GraficaSentimientos';
import GraficaEstadisticas from './GraficaEstadisticas';
export default function EstadisticasModelo() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/estadisticas")
      .then(res => res.json())
      .then(setData);
  }, []);

  if (!data) return <p className="text-center text-[#4338ca]">Cargando estadísticas...</p>;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4 text-[#1e3a8a]">Estadísticas del Modelo</h3>
      <ul className="space-y-2 text-sm text-gray-800">
        <li><strong>Precisión:</strong> {data.precision.toFixed(2)}</li>
        <li><strong>Recall:</strong> {data.recall.toFixed(2)}</li>
        <li><strong>F1 Score:</strong> {data.f1_score.toFixed(2)}</li>
        <li><strong>Total de muestras:</strong> {data.total_muestras}</li>
      </ul>
      <h4 className="mt-6 font-medium text-[#1e3a8a]">Distribución de clases</h4>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2 text-sm text-gray-700">
        {Object.entries(data.distribucion_clases).map(([emocion, cantidad]) => (
          <li key={emocion} className="bg-[#f3e8ff] px-3 py-2 rounded shadow-sm">
            <span className="font-medium">{emocion}:</span> {cantidad}
          </li>
        ))}
      </ul>
      <div className="bg-white rounded-xl shadow p-6">
        {/* Aquí va la gráfica */}
        <GraficaSentimientos />
        {/* Gráfica de barras */}
        <GraficaEstadisticas />
        </div>
    </div>
    
  );
}
