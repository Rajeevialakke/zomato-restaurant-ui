import React from 'react'

const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="card">
      <div className="card-content">
        <h3>{restaurant.name}</h3>
        <div className="meta">
          <span className="rating">{restaurant.rating} ★</span>
          <span>{restaurant.cuisine}</span>
        </div>
        <div className="details">
          <span>{restaurant.distance}</span>
          <span>{restaurant.price}</span>
        </div>
      </div>
    </div>
  )
}

export default RestaurantCard
