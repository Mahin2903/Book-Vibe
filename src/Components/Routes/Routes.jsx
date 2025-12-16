import React from 'react';

import { createBrowserRouter, RouterProvider } from 'react-router'
import Root from '../../pages/Root/Root';
import ErrorPage from '../../pages/ErrorPage/ErrorPage';
import Home from '../../pages/Home/Home';
import About from '../../pages/About/About';
import BookDetails from '../../pages/BookDetails/BookDetails';
import Readlist from '../../Readlist/Readlist';

export const router = createBrowserRouter(
  [
    {
      path:"/",
      Component: Root,
      errorElement:<ErrorPage>,</ErrorPage>,
      children:[
        {
            index: true,
            path:"/",
            loader:() => fetch('booksData.json'),
            Component: Home,

        },
        {
            path:"/about",
            Component: About,
        },
        {
            path:'bookDetails/:id',
            loader:() => fetch('./booksData.json'),
            Component: BookDetails,
        },
        {
            path:'Readlist',
            loader:() => fetch('./booksData.json'),
            Component: Readlist,
        }
      ]
    },
    
  ]
);
