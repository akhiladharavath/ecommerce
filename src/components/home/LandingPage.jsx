import React from "react";
import Bag from "../../assets/bag.png";

const LandingPage = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="flex flex-col-reverse items-center justify-center lg:flex-row lg:justify-between lg:gap-10">
      
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-4xl py-5 font-bold md:text-5xl">
            Discover the art of handmade.
          </h1>
          <h1 className="text-xl pb-5 md:text-2xl">
            Find your new favorite cozy piece.
          </h1>
          <button className="bg-[#AE75DA] rounded-xl text-white p-2 hover:bg-[#934790] w-32">
            Shop Now
          </button>
        </div>

      
        <div className="flex justify-center py-8 lg:py-0">
          <img src={Bag} alt="bag" className="w-60 md:w-80 lg:w-96" />
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
