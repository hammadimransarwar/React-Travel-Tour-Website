import {Outlet} from 'react-router-dom'
import Navbar from '../NavBar/Navbar.jsx'
import Footer from '../Footer/Footer.jsx'
export default function Layout(){
   return(
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    </>
   )
}