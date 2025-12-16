import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../../Utility/AddToDb';

const BookDetails = () => {
    const { id } = useParams();
    const bookid = parseInt(id);
    const data = useLoaderData();
    const singleBook = data.find(book => book.bookId === bookid);

    if (!singleBook) return null;

    const { image, bookName, author } = singleBook;

    const handleRead = id =>{
        addToStoredDB(id);
    }

    return (
        <div className="px-4 md:px-0">
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-[45px]">

                {/* Image Section */}
                <div className="w-full lg:w-[553px] h-[640px] lg:h-[711px] rounded-2xl bg-[#1313130d] pt-10">
                    <img
                        src={image}
                        className="mx-auto w-[70%] sm:w-[60%] lg:max-w-[425px] mt-[74px] max-h-[564px]"
                        alt={bookName}
                    />
                </div>

                {/* Details Section */}
                <div className="w-full lg:w-[550px]">
                    <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-semibold">
                        {bookName}
                    </h1>

                    <p className="text-base sm:text-lg text-gray-500 mb-8">
                        By: {author}
                    </p>

                    <div className="border-b border-gray-300 mb-6"></div>

                    <p className="text-base sm:text-lg text-gray-500 mb-6">
                        Fiction
                    </p>

                    <div className="border-b border-gray-300 mb-6"></div>

                    {/* Review */}
                    <p className="mb-6 text-sm sm:text-base">
                        Review :
                        <span className="text-gray-500">
                            {' '}Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing lectus. Morbi elementum a auctor erat diam tellus. Fermentum faucibus nulla enim ornare.
Id neque neque pretium enim platea urna non dictum. Faucibus dignissim ridiculus nibh tristique massa non.
                        </span>
                    </p>

                    {/* Tags */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
                        <p>Tag</p>
                        <div className="flex gap-3">
                            <span className="px-4 py-1 rounded-full bg-[#23be0a0d] text-[#23be0a] text-sm">
                                Young Adult
                            </span>
                            <span className="px-4 py-1 rounded-full bg-[#23be0a0d] text-[#23be0a] text-sm">
                                Identity
                            </span>
                        </div>
                    </div>

                    <div className="border-b border-gray-300 mb-6"></div>

                    {/* Book Info */}
                    <div className="flex gap-8 mb-6 text-sm sm:text-base">
                        <div className="text-gray-500 space-y-2">
                            <p>Number of pages:</p>
                            <p>Publisher:</p>
                            <p>Year of Publishing:</p>
                            <p>Rating:</p>
                        </div>
                        <div className="space-y-2 mb-6">
                            <p>281</p>
                            <p>{author}</p>
                            <p>1984</p>
                            <p>4.8</p>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={()=>handleRead(id)} className="h-[50px] w-full sm:w-[100px] rounded-lg border border-gray-400">
                            Read
                        </button>
                        <button className="h-[50px] w-full sm:w-[130px] rounded-lg bg-[#50b1c9] text-white">
                            Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
