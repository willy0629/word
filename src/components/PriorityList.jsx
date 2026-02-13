import { useState, useMemo } from 'react';

function PriorityList({ words, onMasteryIncrease }) {
    const [isExpanded, setIsExpanded] = useState(false);

    const priorityWords = useMemo(() => {
        return words
            .filter(w => w.isFavorite)
            .sort((a, b) => {
                if (a.masteryLevel !== b.masteryLevel) {
                    return a.masteryLevel - b.masteryLevel;
                }
                return b.createdAt - a.createdAt;
            })
            .slice(0, isExpanded ? 20 : 4);
    }, [words, isExpanded]);

    if (priorityWords.length === 0) {
        return null;
    }

    return (
        <div className="priority-section">
            <div className="priority-header">
                <h2>🎯 우선 학습 단어</h2>
                <span className="count">{priorityWords.length}개</span>
            </div>
            <div className="priority-scroll">
                {priorityWords.map(word => (
                    <div key={word.id} className="priority-card">
                        <div className="priority-word">
                            <span className="word-text">{word.word}</span>
                            <span className="word-meaning">{word.meaning}</span>
                        </div>
                        <div className="priority-actions">
                            <span className="mastery-badge">
                                Lv.{word.masteryLevel}
                            </span>
                            <button
                                onClick={() => onMasteryIncrease(word.id)}
                                className="btn-mastery"
                            >
                                ✓
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            {words.filter(w => w.isFavorite).length > 4 && (
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="btn-expand"
                >
                    {isExpanded ? '접기 ▲' : '더보기 ▼'}
                </button>
            )}
        </div>
    );
}

export default PriorityList;
