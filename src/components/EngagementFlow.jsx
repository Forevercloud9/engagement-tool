import { useState } from 'react';
import { UserCheck, MessageCircle, BarChart2, UserPlus, CheckCircle } from 'lucide-react';

const STEPS = [
    { id: 'access', label: 'アクセス(足止め)', icon: UserCheck },
    { id: 'approach', label: 'アプローチ(会話)', icon: MessageCircle },
    { id: 'engagement', label: 'エンゲージ(体験)', icon: BarChart2 },
    { id: 'signup', label: '新規会員登録', icon: UserPlus },
];

export default function EngagementFlow({ selectedUser, onRecord }) {
    const [activeSteps, setActiveSteps] = useState({
        access: false,
        approach: false,
        engagement: false,
        signup: false,
    });
    const [comment, setComment] = useState('');

    const toggleStep = (stepId) => {
        // If trying to activate a step, ensure previous steps are active
        const stepIndex = STEPS.findIndex(s => s.id === stepId);

        if (!activeSteps[stepId]) {
            // Activating logic
            const newSteps = { ...activeSteps };
            // Turn on this step and all previous ones
            for (let i = 0; i <= stepIndex; i++) {
                newSteps[STEPS[i].id] = true;
            }
            setActiveSteps(newSteps);
        } else {
            // Deactivating logic
            // Turn off this step and all following ones
            const newSteps = { ...activeSteps };
            for (let i = stepIndex; i < STEPS.length; i++) {
                newSteps[STEPS[i].id] = false;
            }
            setActiveSteps(newSteps);
        }
    };

    const handleSubmit = () => {
        if (!selectedUser) {
            alert('担当者を選択してください。');
            return;
        }

        if (!activeSteps.access) {
            alert('少なくとも「アクセス」は記録してください。');
            return;
        }

        onRecord({
            user: selectedUser,
            ...activeSteps,
            comment
        });

        // Reset form
        setActiveSteps({
            access: false,
            approach: false,
            engagement: false,
            signup: false,
        });
        setComment('');
    };

    return (
        <div className="engagement-flow">
            <div className="steps-container">
                {STEPS.map((step, index) => {
                    const Icon = step.icon;
                    const isActive = activeSteps[step.id];
                    const isNext = index === 0 ? true : activeSteps[STEPS[index - 1].id]; // Can click if previous is active

                    return (
                        <button
                            key={step.id}
                            className={`step-button ${isActive ? 'active' : ''} ${!isNext && !isActive ? 'disabled' : ''}`}
                            onClick={() => toggleStep(step.id)}
                            disabled={!isActive && !isNext}
                        >
                            <div className="step-icon-wrapper">
                                <Icon size={32} />
                            </div>
                            <span className="step-label">{step.label}</span>
                            {isActive && <div className="step-active-indicator" />}
                        </button>
                    );
                })}
            </div>

            <div className="comment-section">
                <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="コメント（任意）：お客様の反応や要望など..."
                    className="comment-input"
                    rows={3}
                />
            </div>

            <button className="submit-button" onClick={handleSubmit}>
                <CheckCircle size={24} />
                <span>記録を保存して終了</span>
            </button>
        </div>
    );
}
