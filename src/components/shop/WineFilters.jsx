const WineFilters = ({ filters, onFilterChange }) => {
    return (
        <div className="wine-filters">
            <h2 className="wine-filters__title">Filter Wines</h2>
            <div className="wine-filters__grid">
                <div className="wine-filters__item">
                    <label className="wine-filters__label">Color</label>
                    <select
                        value={filters.color}
                        onChange={(e) => onFilterChange({ ...filters, color: e.target.value })}
                        className="wine-filters__select"
                    >
                        <option value="all">All Colors</option>
                        <option value="red">Red</option>
                        <option value="white">White</option>
                        <option value="sparkling">Sparkling</option>
                    </select>
                </div>
                <div className="wine-filters__item">
                    <label className="wine-filters__label">Flavor Profile</label>
                    <select
                        value={filters.flavor}
                        onChange={(e) => onFilterChange({ ...filters, flavor: e.target.value })}
                        className="wine-filters__select"
                    >
                        <option value="all">All Flavors</option>
                        <option value="bold">Bold</option>
                        <option value="crisp">Crisp</option>
                        <option value="smooth">Smooth</option>
                        <option value="elegant">Elegant</option>
                        <option value="sweet">Sweet</option>
                        <option value="rich">Rich</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default WineFilters;
