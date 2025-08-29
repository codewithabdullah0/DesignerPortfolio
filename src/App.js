import './App.css';
import Home from './Component/Home';
import About from './Component/About';
import NavBar from './Component/NavBar';
import Work from './Component/Work';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from './Component/ScrolltoTop'
import Contact from './Component/Contact';
import { gsap, Power3 } from 'gsap';
import { useEffect } from 'react';
import { useState } from 'react';
import { Dots } from 'react-preloaders';
import { HashLoader } from 'react-spinners';
import MobileNav from './Component/MobileNav'
import Footer from './Component/Footer';
import WebDesign from './Component/WebDesign';
import UIDesign from './Component/UIDesign';
import { HelmetProvider } from "react-helmet-async";
import ECommerce from './Component/ECommerce';


function App() {

  let tl = new gsap.timeline();
  let ease = Power3.easeOut;

  const [loading, setloading] = useState(true);
  useEffect(() => {
    setloading(true)

    setTimeout(()=>{
      setloading(false)
    }, 3000)
  }, [])

  return (
    <div className='app hero'>
      <HelmetProvider>
      {
        loading ? <div className='container-fluid loading-div1'><HashLoader color='#101118'/></div>: <BrowserRouter>

          <ScrollToTop></ScrollToTop>

          <div className='d-sm-block  d-none ' >
            <NavBar></NavBar>
          </div>

          <div className='d-sm-none  d-block' >
            <MobileNav ></MobileNav>
          </div>
          
          <Routes>
            
            <Route path="/" element={<Home timeline={tl} ></Home>} />
            <Route path="/works" element={<Work></Work>} />
            <Route path="/about" element={<About></About>} />
            <Route path="/contact" element={<Contact></Contact>} />
            <Route path="/webdesign" element={<WebDesign></WebDesign>} />
            <Route path="/uidesign" element={<UIDesign></UIDesign>} />
              <Route path="/ecommerce" element={<ECommerce></ECommerce>} />

            


          </Routes>

          <Footer></Footer>

        </BrowserRouter>
      }
      </HelmetProvider>
      
    </div>
  );
}

export default App;






// https://goodluck.agency/login-register/
// mail: sekar@goodluck.agency
// password: 8K68xkTtC4TLNXx


// https://goodluck.agency/wp-admin/
// mail: abdullah.05776@gmail.com
// password: NOTHING ABDULLAH @890
