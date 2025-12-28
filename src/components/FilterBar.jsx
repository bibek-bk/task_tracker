export const FilterBar = ({ activeFilter, onFilterChange }) => {
  const filters = ['all', 'pending', 'done'];

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
            activeFilter === filter
              ? 'bg-blue-600 text-white'
              : 'bg-zinc-900 text-gray-400 hover:bg-gray-800'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};