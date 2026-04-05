import React, { useState } from 'react'
import Button from './Button'
import ColorBox from './ColorBox'

const App = () => {

  const colors = ['red','pink','blue','tomato','green','aqua','yellow']

  const [color, selectedColor] = useState('red')

  return (
    <div>

      <h1 className='bg-red-500 p-5 text-white text-xl'>
        COLOR SWITCHER 🎨
      </h1>

      {
        colors.map((items) => (
          <Button
            key={items}
            color={items}
            selectedColor={selectedColor}
          >
            {items}
          </Button>
        ))
      }

      <ColorBox color={color} />

    </div>
  )
}

export default App