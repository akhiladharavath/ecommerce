import React from 'react'
const items = [
  {
    id: 1,
    name: "Home",
    Link:'/'
    
  },
  {
    id: 1,
    name: "Product",
  },

  {
    id: 1,
    name: "Cart",
  },

  {
    id: 1,
    name: "Contact",
  },
];
const NavBar = () => {
  return (
  <nav className="fixed top-0 left-0 w-full z-10 bg-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">Akhila Crochets</h1>
        </div>
        <div className="flex gap-15">
          {items.map((am, index) => (
            <div key={index} className="hover:border-b-[#9112BC] hover:border-b-2 p-0">
              {am.name}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default NavBar
