import { useState, useEffect } from 'react';

function WordForm({ word, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        word: '',
        meaning: '',
        example: '',
        category: 'eng'
    });

    useEffect(() => {
        if (word) {
            setFormData({
                word: word.word || '',
                meaning: word.meaning || '',
                example: word.example || '',
                category: word.category || 'eng'
            });
        }
    }, [word]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.word.trim() || !formData.meaning.trim()) {
            alert('단어와 뜻을 입력해주세요.');
            return;
        }
        onSave({
            ...formData,
            id: word ? word.id : crypto.randomUUID(),
            isFavorite: word ? word.isFavorite : false,
            masteryLevel: word ? word.masteryLevel : 0,
            createdAt: word ? word.createdAt : Date.now()
        });
        setFormData({ word: '', meaning: '', example: '', category: 'eng' });
    };

    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2>{word ? '단어 수정' : '새 단어 추가'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>단어</label>
                        <input
                            type="text"
                            value={formData.word}
                            onChange={(e) => setFormData({ ...formData, word: e.target.value })}
                            placeholder="단어를 입력하세요"
                            autoFocus
                        />
                    </div>
                    <div className="form-group">
                        <label>뜻</label>
                        <input
                            type="text"
                            value={formData.meaning}
                            onChange={(e) => setFormData({ ...formData, meaning: e.target.value })}
                            placeholder="뜻을 입력하세요"
                        />
                    </div>
                    <div className="form-group">
                        <label>예문</label>
                        <textarea
                            value={formData.example}
                            onChange={(e) => setFormData({ ...formData, example: e.target.value })}
                            placeholder="예문을 입력하세요 (선택)"
                            rows="3"
                        />
                    </div>
                    <div className="form-group">
                        <label>카테고리</label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="eng">영어</option>
                            <option value="jpn">일본어</option>
                            <option value="other">기타</option>
                        </select>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-primary">
                            {word ? '수정' : '추가'}
                        </button>
                        <button type="button" onClick={onCancel} className="btn-secondary">
                            취소
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default WordForm;
