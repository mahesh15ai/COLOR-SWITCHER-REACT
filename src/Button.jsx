import React from 'react'

const Button = ({ color, selectedColor, children }) => {

  function setColor() {
    selectedColor(color)
  }

  return (
    <button
      onClick={setColor}
      style={{ backgroundColor: color }}
      className="m-2 px-4 py-2 text-white rounded"
    >
      {children}
    </button>
  )
}

export default Button