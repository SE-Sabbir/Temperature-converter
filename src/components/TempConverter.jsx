import React, { useState } from 'react'
import Celsius from './Celsius'
import Farenhite from './Farenhite'

const TempConverter = () => {
  const [temperature , setTemperature] = useState({
    celsius:"",
    farenhite:""
  })

  // handle celsius change
  const handleCelsius = (value) => {
    const celsius = parseFloat(value) || 0;
    const farenhiteCal = (celsius * 9) / 5 + 32
    setTemperature({
      celsius: value,
      farenhite: farenhiteCal.toFixed(1)
    })
  }

  // handle farenhite change
  const handleFarenhite = (value) => {
    const farenhiteCal = parseFloat(value)
    const celsius = ((farenhiteCal - 32) * 5) / 9;
    setTemperature({
      celsius: farenhiteCal.toFixed(1),
      farenhite: value
    })
  }

  return (
    <div className='w-full max-w-sm mx-auto p-4 rounded-2xl space-y-5 shadow-lg bg-blue-300 ' >
      <h2 className='text-4xl font-bold text-center uppercase text-blue-300 bg-white rounded-2xl p-5 shadow-lg '>Temperature Converter</h2>
      <Celsius celsius={temperature.celsius} onChangehandler={handleCelsius} />
      <Farenhite farenhite={temperature.farenhite} onChangehandler={handleFarenhite} />
    </div>
  )
}

export default TempConverter