import { useState } from 'react';
import { useData } from './hooks/useData';
import UserSelect from './components/UserSelect';
import EngagementFlow from './components/EngagementFlow';
import DashboardChart from './components/DashboardChart';
import RecentComments from './components/RecentComments';
import { LayoutDashboard, PenTool } from 'lucide-react';
import './App.css';

function App() {
    const { users, logs, addLog, getStats } = useData();
    const [selectedUser, setSelectedUser] = useState('');
    const [currentView, setCurrentView] = useState('input'); // 'input' or 'dashboard'

    const stats = getStats();

    const handleRecord = (data) => {
        addLog(data);
        alert('接客記録を保存しました！');
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>イベントエンゲージメントツール</h1>
                <nav className="view-toggle">
                    <button
                        className={`toggle-btn ${currentView === 'input' ? 'active' : ''}`}
                        onClick={() => setCurrentView('input')}
                    >
                        <PenTool size={18} /> 入力
                    </button>
                    <button
                        className={`toggle-btn ${currentView === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        <LayoutDashboard size={18} /> ダッシュボード
                    </button>
                </nav>
            </header>

            <main className="app-content">
                {currentView === 'input' ? (
                    <div className="input-view fade-in">
                        <UserSelect
                            users={users}
                            selectedUser={selectedUser}
                            onSelect={setSelectedUser}
                        />
                        <EngagementFlow
                            selectedUser={selectedUser}
                            onRecord={handleRecord}
                        />
                    </div>
                ) : (
                    <div className="dashboard-view fade-in">
                        <div className="stats-grid">
                            <div className="stat-card">
                                <h4>総アクセス数</h4>
                                <p className="stat-number">{stats.total.access}</p>
                            </div>
                            <div className="stat-card">
                                <h4>総アプローチ数</h4>
                                <p className="stat-number">{stats.total.approach}</p>
                            </div>
                            <div className="stat-card">
                                <h4>エンゲージメント</h4>
                                <p className="stat-number">{stats.total.engagement}</p>
                            </div>
                            <div className="stat-card highlight">
                                <h4>新規登録</h4>
                                <p className="stat-number">{stats.total.signup}</p>
                            </div>
                        </div>

                        <div className="chart-section">
                            <DashboardChart data={stats.total} />
                        </div>

                        <div className="comments-section">
                            <RecentComments logs={logs} />
                        </div>

                        <div className="staff-stats">
                            <h3>スタッフ別成績</h3>
                            <div className="table-responsive">
                                <table>
                                    <thead>
                                        <tr>
                                            <th>担当者</th>
                                            <th>アクセス</th>
                                            <th>アプローチ</th>
                                            <th>エンゲージ</th>
                                            <th>登録</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.entries(stats.byUser).map(([user, userStats]) => (
                                            <tr key={user}>
                                                <td>{user}</td>
                                                <td>{userStats.access}</td>
                                                <td>{userStats.approach}</td>
                                                <td>{userStats.engagement}</td>
                                                <td>{userStats.signup}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;
