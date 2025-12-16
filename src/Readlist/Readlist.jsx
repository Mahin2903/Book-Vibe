import React, { useEffect, useMemo, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../Utility/AddToDb';
import Book from '../pages/Books/Book';
import { FaAngleDown } from "react-icons/fa";

const Readlist = () => {
    const data = useLoaderData();
    const [readList, setReadList] = useState([]);
    const [sortBy, setSortBy] = useState('');

    // Load read list from localStorage + loader data
    useEffect(() => {
        const storedBookData = getStoredBook();
        const storedIds = storedBookData.map(id => Number(id));
        const myReadList = data.filter(book =>
            storedIds.includes(book.bookId)
        );
        setReadList(myReadList);
    }, [data]);

    // Sorted read list (derived state)
    const sortedReadList = useMemo(() => {
        const list = [...readList];

        if (sortBy === 'name') {
            list.sort((a, b) => a.bookName.localeCompare(b.bookName));
        }

        if (sortBy === 'price') {
            list.sort((a, b) => a.price - b.price);
        }

        return list;
    }, [readList, sortBy]);

    return (
        <div>
            <Tabs>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>Wishlist Books</Tab>
                </TabList>

                {/* Read Books */}
                <TabPanel>
                    <div className="flex justify-end mb-6">
                        <div className="dropdown dropdown-bottom dropdown-end">
                            <button className="btn bg-green-500 text-white">
                                Sort by <FaAngleDown />
                            </button>

                            <ul className="dropdown-content menu bg-green-500 w-52 p-2 shadow text-white">
                                <li>
                                    <button onClick={() => setSortBy('name')}>
                                        Sort by name
                                    </button>
                                </li>
                                <li>
                                    <button onClick={() => setSortBy('price')}>
                                        Sort by price
                                    </button>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {sortedReadList.map(book => (
                        <Book key={book.bookId} singleBook={book} />
                    ))}
                </TabPanel>

                {/* Wishlist */}
                <TabPanel>
                    <h2 className="text-xl font-semibold">
                        Wishlist is here
                    </h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default Readlist;
