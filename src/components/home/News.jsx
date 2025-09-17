import React from 'react'

const News = () => {
  return (
    <div>
      <h1 className="text-3xl p-2">Newsletter</h1>
      <h1 className='text-lg'>Subscribe to our nesletter to get the latest updates.</h1>
      <div className='flex justify-center gap-3 p-5'>
        <input
          type="text"
          placeholder="Your Email"
          className="border border-[#9112BC] rounded-md p-2 outline-none"
        />
        <button className="bg-[#AE75DA] rounded-xl text-white p-2 hover:bg-[#934790]">
          Subscribe
        </button>
      </div>
    </div>
  );
}

export default News
