import React from 'react';
import Bookimg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='mb-[100px]'>
            <div className='flex bg-[#1313130d] rounded-2xl p-10 px-[120px] justify-between'>
                <div className='my-auto'>
                <h1 className='text-[56px] mb-[16px]'>Books to freshen up <br /> your bookshelf</h1>
                <button className='btn w-[190px] h-[65px] bg-[#23be0a] text-white'>View the list</button>
            </div>
            <div>
                <img src={Bookimg} className='w-[418px] h-[395px] rounded-2xl' alt="" />
            </div>
            </div>
        </div>
    );
};

export default Banner;