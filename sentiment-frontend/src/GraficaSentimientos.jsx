import { PieChart, Pie, Cell, Tooltip } from 'recharts'; // quitamos Legend

const data = [
  { name: 'alegría', value: 3236 },
  { name: 'amor', value: 3232 },
  { name: 'enojo', value: 3363 },
  { name: 'miedo', value: 3243 },
  { name: 'sorpresa', value: 3361 },
  { name: 'tristeza', value: 3365 },
];

const COLORS = ['#a5b4fc', '#c4b5fd', '#fca5a5', '#fdba74', '#6ee7b7', '#93c5fd'];

export default function GraficaSentimientos() {
  return (
    <div className="flex justify-center mt-4">
      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}
