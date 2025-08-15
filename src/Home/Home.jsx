// src/Component/Pages/Home.jsx
import React from "react";
import HeroSection from "../Component/HeroSection/HeroSection";
import Title from "../Component/Title/Title";
import Services from "../Component/Services/Services";
import Categories from "../Component/Categories/Categories";
import NewArrival from "../Component/NewArrival/NewArrival";
import Contact from "../Component/Contact/Contact";
import Footer from "../Component/Footer/Footer";


const Home = () => {
  return (
    <>
      <div id="hero">
        <HeroSection/>
      </div>
      <div className="container">
        <div id="services">
          <Title heading="Service" subheading="Our services" />
          <Services/>
        </div>

        <div id="categories">
           <Title heading="Categories" />
           <Categories />
        </div>
        <div id="new_arrival">
          <Title heading="New Arrivals" />
          <NewArrival />
        </div>
        <div id="contact">
            <Title heading="CONTACT US" subheading="Get in touch"/>
            <Contact />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Home;
