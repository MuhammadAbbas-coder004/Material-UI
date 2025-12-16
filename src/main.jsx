import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './comopnents/Navbar'
import  Home  from './comopnents/pages/Home'
import  Product  from './comopnents/pages/Product'
import  Singleproduct  from './comopnents/pages/Singleproduct'
import Footer from './comopnents/Footer'


createRoot(document.getElementById('root')).render(
  <>
 <BrowserRouter>
<Navbar />
 <Routes>
<Route index element = {<Home />} />
<Route path='product' element = {<Product />} />
<Route path='/singleproduct/:id' element = {<Singleproduct />} /> 
 </Routes>
   <Footer />
 </BrowserRouter>

  </>

)
