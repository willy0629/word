function WordList({ words, onEdit, onToggleFavorite, onDelete }) {
    if (words.length === 0) {
        return (
            <div className="empty-state">
                <p>단어가 없습니다. 단어를 추가해주세요!</p>
            </div>
        );
    }

    return (
        <div className="word-list">
            {words.map(word => (
                <div key={word.id} className="word-card">
                    <div className="word-header">
                        <div className="word-info">
                            <h3>{word.word}</h3>
                            <span className="category-badge">{word.category}</span>
                        </div>
                        <button
                            onClick={() => onToggleFavorite(word.id)}
                            className="btn-star"
                        >
                            {word.isFavorite ? '⭐' : '☆'}
                        </button>
                    </div>
                    <p className="word-meaning">{word.meaning}</p>
                    {word.example && (
                        <p className="word-example">"{word.example}"</p>
                    )}
                    <div className="word-actions">
                        <button onClick={() => onEdit(word)} className="btn-edit">
                            수정
                        </button>
                        <button onClick={() => onDelete(word.id)} className="btn-delete">
                            삭제
                        </button>
                    </div>
                    {word.masteryLevel > 0 && (
                        <div className="mastery-level">
                            암기 단계: {'⭐'.repeat(word.masteryLevel)}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default WordList;
