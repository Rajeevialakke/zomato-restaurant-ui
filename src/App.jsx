import React, { useState } from 'react'
import restaurants from './data'
import RestaurantCard from './components/RestaurantCard'
import FilterBar from './components/FilterBar'

const App = () => {
  const [search, setSearch] = useState("")
  const [cuisine, setCuisine] = useState("")
  const [rating, setRating] = useState("")

  const filtered = restaurants.filter((res) => {
    return (
      res.name.toLowerCase().includes(search.toLowerCase()) &&
      (cuisine ? res.cuisine === cuisine : true) &&
      (rating ? res.rating >= parseFloat(rating) : true)
    )
  })

  return (
    <div className="container">
      <header className="header">Zomato</header>
      <FilterBar
        search={search}
        setSearch={setSearch}
        cuisine={cuisine}
        setCuisine={setCuisine}
        rating={rating}
        setRating={setRating}
      />
      <div className="list">
        {filtered.length > 0 ? (
          filtered.map((res) => (
            <RestaurantCard key={res.id} restaurant={res} />
          ))
        ) : (
          <div className="empty">No restaurants found.</div>
        )}
      </div>
    </div>
  )
}

export default App
