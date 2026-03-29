import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

export default function CategoryChart({ data }) {
  if (!data.length) return null;
  return (
    <Card title="Розподіл покупок за категоріями">
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 30 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E5" />
            <XAxis dataKey="name" angle={-30} textAnchor="end" tick={{ fill: '#6b6b6b', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6b6b6b', fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E4E4E5', fontSize: 13 }} />
            <Bar dataKey="count" name="Покупки" fill="#080E1D" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
