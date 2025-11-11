import React from 'react'

const Sidebar = ({categories,setCategory}) => {
  return (
    <div className='p-4 bg-white rounded-xl shadow h-fit'>
        <h2 className='font-bold mb-4 text-lg'>
            Filter By category
        </h2>
        <div className='flex flex-col gap-3'>
            {categories.map((c)=>(
                <button
                key={c}
                onClick={()=>setCategory(c)}
                className='px-3 py-2 rounded bg-gray-100 hover:bg-purple-600 hover:text-white'>
                    {c}
                </button>
            ))}
        </div>
    </div>
  )
}

export default Sidebar