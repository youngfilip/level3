

import React from 'react'
import Nav from '../components/Nav';
import Footer from '../components/Footer';

import AppButton from "../components/AppButton"

const LandingPage = () => {
  return (
    <>
    
       <Nav/>


       <section style={{display: "flex", justifyContent: "space-evenly", alignItems: "center", padding: '20px'}}>
            <div>
                <h1 style={{color: 'blue', fontSize: "3em", paddingBottom: '20px'}}>Welcome to Shopify</h1>
                <p style={{textAlign: 'right', paddingBottom: '20px'}}>Where products are affordable...</p>
                <AppButton
                  text="Buy now"
                  bgColor="orangered"
                  useBorder='8px'
                  textColor='white'
                
                
                
                />
            </div>

            <div>
                <img src="/heroimages/hero-image.jpeg" alt="hero-image" style={{width: "500px"}}/>
            </div>
       </section>

        



       <Footer/>
    
    </>
  )
}




export default LandingPage