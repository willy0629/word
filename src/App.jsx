import { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import SearchBar from './components/SearchBar';
import PriorityList from './components/PriorityList';
import WordList from './components/WordList';
import WordForm from './components/WordForm';
import QuizModal from './components/QuizModal';
import ImportManager from './components/ImportManager';

function App() {
    const [words, setWords] = useLocalStorage('vocabulary-words', []);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('eng');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
    const [editingWord, setEditingWord] = useState(null);
    const [showWordForm, setShowWordForm] = useState(false);
    const [quizMode, setQuizMode] = useState(null);

    // 필터링된 단어 목록
    const filteredWords = useMemo(() => {
        return words.filter(word => {
            const matchesSearch = !searchQuery ||
                word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                word.meaning.includes(searchQuery);
            const matchesCategory = word.category === categoryFilter;
            const matchesFavorite = showFavoritesOnly ? word.isFavorite : true;
            return matchesSearch && matchesCategory && matchesFavorite;
        });
    }, [words, searchQuery, categoryFilter, showFavoritesOnly]);

    // 정렬된 단어 목록
    const sortedWords = useMemo(() => {
        return [...filteredWords].sort((a, b) => {
            // 암기 단계가 낮은 순서 우선
            if (a.masteryLevel !== b.masteryLevel) {
                return a.masteryLevel - b.masteryLevel;
            }
            // 최신 순서
            return b.createdAt - a.createdAt;
        });
    }, [filteredWords]);

    // 핸들러 함수들
    const handleAddWord = () => {
        setEditingWord(null);
        setShowWordForm(true);
    };

    const handleEditWord = (word) => {
        setEditingWord(word);
        setShowWordForm(true);
    };

    const handleSaveWord = (word) => {
        setWords(prevWords => {
            const existing = prevWords.find(w => w.id === word.id);
            if (existing) {
                return prevWords.map(w => w.id === word.id ? word : w);
            } else {
                return [...prevWords, word];
            }
        });
        setShowWordForm(false);
    };

    const handleDeleteWord = (id) => {
        if (confirm('정말 이 단어를 삭제하시겠습니까?')) {
            setWords(prevWords => prevWords.filter(w => w.id !== id));
        }
    };

    const handleToggleFavorite = (id) => {
        setWords(prevWords =>
            prevWords.map(w =>
                w.id === id ? { ...w, isFavorite: !w.isFavorite } : w
            )
        );
    };

    const handleMasteryIncrease = (id) => {
        setWords(prevWords =>
            prevWords.map(w =>
                w.id === id && w.masteryLevel < 3
                    ? { ...w, masteryLevel: w.masteryLevel + 1 }
                    : w
            )
        );
    };

    const handleImport = (newWords) => {
        setWords(prevWords => [...prevWords, ...newWords]);
    };

    const handleClearFavorites = () => {
        setWords(prevWords =>
            prevWords.map(w => ({ ...w, isFavorite: false }))
        );
    };

    const handleDeleteAll = () => {
        setWords([]);
    };

    const handleStartQuiz = (mode) => {
        setQuizMode(mode);
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>📚 어휘장</h1>
                <div className="header-actions">
                    <button
                        onClick={() => handleStartQuiz('all')}
                        className="btn-quiz"
                    >
                        🎯 전체 퀴즈
                    </button>
                    <button
                        onClick={() => handleStartQuiz('favorites')}
                        className="btn-quiz-favorites"
                    >
                        ⭐ 즐겨찾기 퀴즈
                    </button>
                </div>
            </header>

            <main className="app-main">
                <SearchBar
                    query={searchQuery}
                    onQueryChange={setSearchQuery}
                    category={categoryFilter}
                    onCategoryChange={setCategoryFilter}
                    showFavorites={showFavoritesOnly}
                    onToggleFavorites={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    onAddWord={handleAddWord}
                />

                <PriorityList
                    words={words}
                    onMasteryIncrease={handleMasteryIncrease}
                />

                <section className="word-section">
                    <div className="section-header">
                        <h2>단어 목록</h2>
                        <span className="count">{sortedWords.length}개</span>
                    </div>
                    <WordList
                        words={sortedWords}
                        onEdit={handleEditWord}
                        onToggleFavorite={handleToggleFavorite}
                        onDelete={handleDeleteWord}
                    />
                </section>
            </main>

            <footer className="app-footer">
                <ImportManager
                    onImport={handleImport}
                    onClearFavorites={handleClearFavorites}
                    onDeleteAll={handleDeleteAll}
                />
            </footer>

            {showWordForm && (
                <WordForm
                    word={editingWord}
                    onSave={handleSaveWord}
                    onCancel={() => setShowWordForm(false)}
                />
            )}

            {quizMode && (
                <QuizModal
                    words={words}
                    mode={quizMode}
                    onClose={() => setQuizMode(null)}
                    onMasteryIncrease={handleMasteryIncrease}
                />
            )}
        </div>
    );
}

export default App;
