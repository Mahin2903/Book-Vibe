import React from 'react';
import { FaStarHalfAlt } from "react-icons/fa";
import { Link } from 'react-router';


const Book = ({singleBook}) => {

    const {bookName, author, image, bookId} = singleBook;

    return (
        <Link to={`bookDetails/${bookId}`}><div >
            <div className="card bg-base-100 w-96 shadow-sm bg-gray-100 mx-auto ">
  <figure className="px-10 pt-10">
    <img
      src={image}
      alt="Shoes"
      className="rounded-xl max-h-[230px] " />
  </figure>

  <div className='flex mt-4 gap-3 justify-between'>
    <div className='w-[125px] h-[33px] bg-[#23be0a0d] text-center items-center rounded-4xl'>
        <p className='text-[#23be0a] my-auto'>Young adult</p>
    </div>
    <div className='w-[125px] h-[33px] bg-[#23be0a0d] text-center items-center rounded-4xl'>
        <p className='text-[#23be0a]'>Identity</p>
    </div>
  </div>
  <div className="card-body">
    {
        
    }
    <h2 className="card-title">{bookName}</h2>
    <p>by: {author}</p>
    <div className="flex justify-between gap-[190px] mt-[40px]">
      <p>Fiction</p>
      <div className='flex items-center gap-4'>
        <p>5.00 </p>
        <FaStarHalfAlt />
      </div>
    </div>
  </div>
</div>
        </div></Link>
    );
};

export default Book;