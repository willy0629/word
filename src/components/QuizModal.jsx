import { useState, useEffect } from 'react';

function QuizModal({ words, mode, onClose, onMasteryIncrease }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const targetWords = mode === 'favorites'
        ? words.filter(w => w.isFavorite)
        : words;

    useEffect(() => {
        setIsFlipped(false);
    }, [currentIndex]);

    if (targetWords.length === 0) {
        return (
            <div className="modal-overlay" onClick={onClose}>
                <div className="modal-content quiz-empty" onClick={(e) => e.stopPropagation()}>
                    <h2>퀴즈</h2>
                    <p>
                        {mode === 'favorites'
                            ? '즐겨찾기한 단어가 없습니다.'
                            : '단어가 없습니다.'}
                    </p>
                    <button onClick={onClose} className="btn-primary">닫기</button>
                </div>
            </div>
        );
    }

    const currentWord = targetWords[currentIndex];

    const handleNext = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev + 1) % targetWords.length);
    };

    const handleMasteryComplete = () => {
        onMasteryIncrease(currentWord.id);
        handleNext();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="quiz-container" onClick={(e) => e.stopPropagation()}>
                <div className="quiz-header">
                    <h2>학습 퀴즈</h2>
                    <span className="quiz-progress">
                        {currentIndex + 1} / {targetWords.length}
                    </span>
                </div>
                <div className="quiz-card-container">
                    <div
                        className={`quiz-card ${isFlipped ? 'flipped' : ''}`}
                        onClick={() => setIsFlipped(!isFlipped)}
                    >
                        <div className="card-front">
                            <h3 className="quiz-word">{currentWord.word}</h3>
                            <p className="quiz-hint">클릭해서 뒤집기</p>
                        </div>
                        <div className="card-back">
                            <h3 className="quiz-meaning">{currentWord.meaning}</h3>
                            {currentWord.example && (
                                <p className="quiz-example">"{currentWord.example}"</p>
                            )}
                        </div>
                    </div>
                </div>
                <div className="quiz-actions">
                    <button onClick={handleMasteryComplete} className="btn-mastery">
                        ✓ 암기 완료
                    </button>
                    <button onClick={handleNext} className="btn-next">
                        다음 →
                    </button>
                </div>
                <button onClick={onClose} className="btn-close">닫기</button>
            </div>
        </div>
    );
}

export default QuizModal;
