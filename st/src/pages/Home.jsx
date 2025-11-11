import React ,{useState}from 'react'
import {products} from "../data/products"
import Productcard from '../components/Productcard'
import Sidebar from '../components/Sidebar'
const Home = () => {
    const [category,setCategory]=useState("all");

    const filtered =
    category==="all"?products:products.filter((p) =>p.category === category);
  return (
    <div className='p-6 grid grid-cols-1 md:grid-cols-4 gap-6'>
        <Sidebar categories={["all","men","women","kids"]} 
        setCategory={setCategory}/>
        <div className='md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {filtered.map((item)=>(
                <Productcard key={item.id} item={item}/>
            ))}
        </div>
    </div>
  )
}

export default Home