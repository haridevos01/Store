import React from 'react'
import { Link } from 'react-router-dom';
const Productcard = ({item}) => {
  return (
 <Link to = {`/product/${item.id}`} className="p-4 bg-white rounded-xl shadow hover:scale-[1.02 transition block">
 <img src={item.image} alt={item.title} className="w-full h-52 object-contain"/>
 <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>

 <p className="text-purple-600 font-bold text-xl mt-2">{item.price}</p>
 </Link>
  )
}

export default Productcard