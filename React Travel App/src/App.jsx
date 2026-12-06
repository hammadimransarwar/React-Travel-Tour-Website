import { useState } from 'react'
import { RouterProvider,createBrowserRouter } from 'react-router-dom'
import Layout from './Layout/Layout.jsx'
import Home from './Home/Home.jsx'
import Navbar from './NavBar/Navbar.jsx'
import Gallery from './Galley/Gallery.jsx'
import About from './About/AboutUs.jsx'
import Contact from './Contact/Contact.jsx'
function App() {
  const routes=createBrowserRouter([
    {
      path:'/',
      element:<Layout/>,
      children:[
        {
          path:"",
          element:<Home/>
        },
        {
          path:"gallery",
          element:<Gallery/>
        },
        {
          path:"about",
          element:<About/>
        }
        ,{
          path:"contact",
          element:<Contact/>
        }
      ]
    }
  ])
  return (
    <>
    <RouterProvider router={routes}></RouterProvider>
    </>
  )
}

export default App
