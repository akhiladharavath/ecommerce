import React from 'react'
import Card from './Card';
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";
import image4 from "../../assets/image4.png";

const items = [
  {
    image: image1,
    name: "Accesorries",
  },
  {
    image: image2,
    name: "Hand bags",
  },
  {
    image: image3,
    name: "Key chains",
  },
  {
    image: image4,
    name: "Clothing",
  },
];
const Featured = () => {
  return (
    <div>
      <h1 className='text-3xl'>Explore our collections</h1>
      <div className='flex justify-between p-10 '>
        {items.map((item, index) => (
          <div key={index} className="flex">
            <Card image={item.image} name={item.name} price={item.price} />
          </div>
        ))}
      </div>
    </div>
  );
}
// const card=({image, name})=>{
//     return(
//         <div>
//             <img src={image}/>
//             <h1>{title}</h1>
//         </div>
//     ) 
// }

export default Featured
