import { useState } from 'react';

function ImportManager({ onImport, onClearFavorites, onDeleteAll }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            const text = event.target.result;
            const lines = text.split('\n');

            const newWords = lines
                .filter(line => line.trim())
                .map(line => {
                    const parts = line.split('/');
                    const word = parts[0]?.trim() || '';
                    const meaning = parts[1]?.trim() || '';

                    if (!word) return null;

                    return {
                        id: crypto.randomUUID(),
                        word,
                        meaning,
                        example: '',
                        category: 'eng',
                        isFavorite: false,
                        masteryLevel: 0,
                        createdAt: Date.now()
                    };
                })
                .filter(w => w !== null);

            if (newWords.length > 0) {
                onImport(newWords);
                alert(`${newWords.length}개의 단어를 추가했습니다.`);
            } else {
                alert('추가할 단어가 없습니다.');
            }
        };

        reader.readAsText(file);
        // Reset input
        e.target.value = '';
    };

    const handleClearFavorites = () => {
        if (confirm('정말 모든 즐겨찾기를 해제하시겠습니까?')) {
            onClearFavorites();
            alert('즐겨찾기가 초기화되었습니다.');
        }
    };

    const handleDeleteAll = () => {
        if (confirm('정말 모든 데이터를 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.')) {
            onDeleteAll();
            alert('모든 데이터가 삭제되었습니다.');
        }
    };

    if (!isOpen) {
        return (
            <button onClick={() => setIsOpen(true)} className="btn-settings">
                ⚙️ 관리
            </button>
        );
    }

    return (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
            <div className="modal-content settings-modal" onClick={(e) => e.stopPropagation()}>
                <h2>데이터 관리</h2>
                <div className="settings-section">
                    <h3>파일 임포트</h3>
                    <p className="settings-hint">
                        형식: 단어/뜻 (줄바꿈으로 구분)<br/>
                        예: hello/안녕하세요
                    </p>
                    <input
                        type="file"
                        onChange={handleFileUpload}
                        accept=".txt"
                        className="file-input"
                    />
                </div>
                <div className="settings-section">
                    <h3>데이터 초기화</h3>
                    <button onClick={handleClearFavorites} className="btn-warning">
                        즐겨찾기 초기화
                    </button>
                    <button onClick={handleDeleteAll} className="btn-danger">
                        전체 삭제
                    </button>
                </div>
                <button onClick={() => setIsOpen(false)} className="btn-secondary">
                    닫기
                </button>
            </div>
        </div>
    );
}

export default ImportManager;
