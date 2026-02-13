const { useState } = React;

function SearchBar({ query, onQueryChange, category, onCategoryChange, showFavorites, onToggleFavorites, onAddWord }) {
    const [localQuery, setLocalQuery] = useState(query);
    const [debouncedQuery, setDebouncedQuery] = useState(query);

    // Simple debounce implementation
    const handleInputChange = (e) => {
        const value = e.target.value;
        setLocalQuery(value);

        setTimeout(() => {
            onQueryChange(value);
        }, 50);
    };

    return (
        <div className="search-bar">
            <div className="search-input-group">
                <input
                    type="text"
                    value={localQuery}
                    onChange={handleInputChange}
                    placeholder="단어 또는 뜻 검색..."
                    className="search-input"
                />
                <button onClick={onAddWord} className="btn-add">
                    + 단어 추가
                </button>
            </div>
            <div className="filter-group">
                <select
                    value={category}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="category-select"
                >
                    <option value="eng">영어</option>
                    <option value="jpn">일본어</option>
                    <option value="other">기타</option>
                </select>
                <button
                    onClick={onToggleFavorites}
                    className={`btn-favorite ${showFavorites ? 'active' : ''}`}
                >
                    {showFavorites ? '⭐ 즐겨찾기만 보기' : '☆ 즐겨찾기만 보기'}
                </button>
            </div>
        </div>
    );
}
