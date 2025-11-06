import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Precisión', value: 0.91 },
  { name: 'Recall', value: 0.91 },
  { name: 'F1 Score', value: 0.91 }
];

export default function GraficaEstadisticas() {
  return (
    <div className="w-full h-64 mt-8">
      <h3 className="text-lg font-semibold text-center text-[#1e3a8a] mb-2">Métricas del Modelo</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis domain={[0, 1]} />
          <Tooltip />
          <Legend />
          <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
