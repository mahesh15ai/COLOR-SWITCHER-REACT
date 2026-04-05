import React from 'react'

const ColorBox = ({ color }) => {
  return (
    <div
      style={{ backgroundColor: color }}
      className="w-60 h-60 rounded-xl shadow-lg mx-auto mt-10 transition-all duration-300"
    >
    </div>
  )
}

export default ColorBox