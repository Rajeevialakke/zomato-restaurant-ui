import React from 'react'

const FilterBar = ({ search, setSearch, cuisine, setCuisine, rating, setRating }) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Search restaurants..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
        <option value="">All Cuisines</option>
        <option value="North Indian">North Indian</option>
        <option value="Italian">Italian</option>
        <option value="Japanese">Japanese</option>
        <option value="Fast Food">Fast Food</option>
        <option value="South Indian">South Indian</option>
      </select>

      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="">All Ratings</option>
        <option value="4">4.0+</option>
        <option value="4.5">4.5+</option>
      </select>
    </div>
  )
}

export default FilterBar
