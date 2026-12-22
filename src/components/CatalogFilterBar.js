import React from 'react';

function CatalogFilterBar({
  categories,
  categoryCounts,
  totalCount,
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchChange,
  onlyAvailable,
  onOnlyAvailableChange,
  onReset,
}) {
  const hasActiveFilter =
    selectedCategory !== 'Tümü' || searchTerm.trim() !== '' || onlyAvailable;

  return (
    <div className="filter-bar">
      <div className="filter-search">
        <input
          type="text"
          className="filter-input"
          placeholder="Kitap adı, yazar veya ISBN ara..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-controls">
        <select
          className="filter-select"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value="Tümü">Tüm Kategoriler ({totalCount})</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat} ({categoryCounts[cat] || 0})
            </option>
          ))}
        </select>

        <label className="filter-toggle">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => onOnlyAvailableChange(e.target.checked)}
          />
          <span>Sadece müsaitler</span>
        </label>

        {hasActiveFilter && (
          <button
            type="button"
            className="filter-reset-btn"
            onClick={onReset}
          >
            Temizle
          </button>
        )}
      </div>
    </div>
  );
}

export default CatalogFilterBar;