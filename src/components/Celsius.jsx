import React from 'react'

const Celsius = ({celsius , onChangehandler}) => {
  return (
    <div className=' text-2xl p-2 rounded-2xl shadow-lg text-blue-300 bg-white'>
      <label>Celsius:</label>
      <input value={celsius} onChange={(e) => onChangehandler(e.target.value)} type="number" placeholder='0° C' className='w-full p-2 my-2 border rounded-2xl' />
    </div>
  )
}

export default Celsius