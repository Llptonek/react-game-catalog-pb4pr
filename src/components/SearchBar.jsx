function SearchBar({ searchText, onSearchChange }) {
  return (
    <div className="search-bar mb-4">
      <input
        type="text"
        className="form-control search-input"
        placeholder="Szukaj gry po tytule"
        value={searchText}
        onChange={onSearchChange}
      />
    </div>
  );
}

export default SearchBar;
