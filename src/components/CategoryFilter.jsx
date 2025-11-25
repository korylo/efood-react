// src/components/CategoryFilter.jsx
const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="categories-filter">
      {categories.map(category => (
        <button
          key={category}
          className={`category-btn ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onCategoryChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;