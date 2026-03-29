import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';

export default function UserActivityChart({ data }) {
  if (!data.length) return null;
  return (
    <Card title="Активність користувачів (топ-10)">
      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E5" />
            <XAxis type="number" tick={{ fill: '#6b6b6b', fontSize: 12 }} />
            <YAxis type="category" dataKey="name" tick={{ fill: '#6b6b6b', fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 10, border: '1px solid #E4E4E5', fontSize: 13 }} />
            <Bar dataKey="count" name="Покупок" fill="#080E1D" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
