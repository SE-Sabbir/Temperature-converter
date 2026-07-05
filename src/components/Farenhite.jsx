import React from 'react'

const Farenhite = ({farenhite , onChangehandler}) => {
  return (
    <div className=' text-2xl p-2 rounded-2xl shadow-lg text-blue-300 bg-white'>
      <label>Farenhite:</label>
      <input value={farenhite} onChange={(e) => onChangehandler(e.target.value)} type="number" placeholder='32° F' className='w-full p-2 my-2 border rounded-2xl' />
    </div>
  )
}

export default Farenhite