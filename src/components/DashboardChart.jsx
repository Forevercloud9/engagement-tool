import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function DashboardChart({ data }) {
    const chartData = [
        { name: 'アクセス', count: data.access },
        { name: 'アプローチ', count: data.approach },
        { name: 'エンゲージ', count: data.engagement },
        { name: '新規登録', count: data.signup },
    ];

    return (
        <div className="chart-container">
            <h3>全体パフォーマンス</h3>
            <div style={{ width: '100%', height: 300 }}>
                <ResponsiveContainer>
                    <BarChart
                        data={chartData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                        <XAxis dataKey="name" stroke="#ccc" />
                        <YAxis stroke="#ccc" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#333', border: 'none', color: '#fff' }}
                            cursor={{ fill: 'rgba(255, 255, 255, 0.1)' }}
                        />
                        <Legend />
                        <Bar dataKey="count" fill="#8884d8" name="件数" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
