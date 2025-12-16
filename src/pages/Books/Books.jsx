import React, { Suspense, useState } from 'react';
import Book from './Book';

const Books = ({data}) => {
    const [Allbooks, SetAllbooks] = useState([])
    const Bookpromise = fetch('booksData.json')
    .then(res => res.json())
    .then(data =>{
        console.log(data)
    })
    return (
        <div >
            <h1 className='text-center text-3xl p-6'>Books</h1>

            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6'>
                <Suspense fallback={<span>Loading......</span>}>
            {
                data.map((singleBook => <Book singleBook={singleBook}></Book>) )
            }
            </Suspense>
            </div>
        </div>
    );
};

export default Books;