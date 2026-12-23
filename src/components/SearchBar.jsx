function SearchBar({ search, setSearch }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search by student name or course..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
        </div>
    )
}

export default SearchBar