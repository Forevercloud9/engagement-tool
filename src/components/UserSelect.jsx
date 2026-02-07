import { ChevronDown } from 'lucide-react';

export default function UserSelect({ users, selectedUser, onSelect }) {
    return (
        <div className="user-select-container">
            <label htmlFor="user-select" className="user-select-label">担当者を選択</label>
            <div className="select-wrapper">
                <select
                    id="user-select"
                    value={selectedUser}
                    onChange={(e) => onSelect(e.target.value)}
                    className="user-select-input"
                >
                    <option value="" disabled>担当者を選択してください</option>
                    {users.map(user => (
                        <option key={user} value={user}>
                            {user}
                        </option>
                    ))}
                </select>
                <ChevronDown className="select-icon" size={20} />
            </div>
        </div>
    );
}
