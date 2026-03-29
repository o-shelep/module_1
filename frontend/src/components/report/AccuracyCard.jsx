import { Loader2, AlertCircle } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import Card from '../ui/Card';

export default function AccuracyCard({ accuracy, loading, error, k, onKChange }) {
  const bestPrecision = accuracy?.precisionAtN
    ? Math.max(...accuracy.precisionAtN.map(p => p.precision))
    : null;

  const kSelector = (
    <div>
      <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#555', marginRight: '0.5rem' }}>K:</span>
      {[2, 3, 5, 7, 10].map(val => (
        <button
          key={val}
          className={`btn ${k === val ? 'btn-primary' : 'btn-outline'}`}
          style={{ marginRight: '0.4rem', padding: '0.25rem 0.7rem', fontSize: '0.82rem' }}
          onClick={() => onKChange(val)}
          disabled={loading}
          title={`Обчислити точність з K=${val} сусідами`}
        >
          {val}
        </button>
      ))}
    </div>
  );

  return (
    <Card title="Точність моделі — Precision@N" actions={kSelector}>
      {loading && (
        <div className="loading">
          <span className="icon-row"><Loader2 size={18} className="spin" /> Обчислення точності...</span>
        </div>
      )}
      {error && (
        <div className="alert alert-error">
          <span className="icon-row"><AlertCircle size={16} /> {error}</span>
        </div>
      )}
      {accuracy && !loading && (
        <>
          {bestPrecision !== null && (
            <div className="alert alert-info" style={{ marginBottom: '1rem' }}>
              Найкраща точність: <strong>{(bestPrecision * 100).toFixed(1)}%</strong> при K={k} сусідах
            </div>
          )}
          <div className="chart-title">
            Precision@N — частка правильно передбачених товарів серед перших N рекомендацій
          </div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={accuracy.precisionAtN} margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E5" />
                <XAxis
                  dataKey="n"
                  tick={{ fill: '#6b6b6b', fontSize: 12 }}
                  label={{ value: 'N (кількість рекомендацій)', position: 'insideBottom', offset: -5, fill: '#6b6b6b', fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 1]}
                  tickFormatter={v => `${(v * 100).toFixed(0)}%`}
                  tick={{ fill: '#6b6b6b', fontSize: 12 }}
                />
                <Tooltip
                  formatter={v => `${(v * 100).toFixed(1)}%`}
                  labelFormatter={l => `Top-${l}`}
                  contentStyle={{ borderRadius: 10, border: '1px solid #E4E4E5', fontSize: 13 }}
                />
                <Legend wrapperStyle={{ fontSize: 13, color: '#080E1D' }} />
                <Line
                  type="monotone"
                  dataKey="precision"
                  name={`Precision (K=${k})`}
                  stroke="#080E1D"
                  strokeWidth={2}
                  dot={{ r: 4, fill: '#080E1D', strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#080E1D', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="table-wrap" style={{ marginTop: '1rem' }}>
            <table>
              <thead>
                <tr><th>Top-N</th><th>Precision</th><th>Влучань</th><th>Всього тестів</th></tr>
              </thead>
              <tbody>
                {accuracy.precisionAtN.map(row => (
                  <tr key={row.n}>
                    <td>Top-{row.n}</td>
                    <td><strong>{(row.precision * 100).toFixed(1)}%</strong></td>
                    <td>{row.hits}</td>
                    <td>{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  );
}
