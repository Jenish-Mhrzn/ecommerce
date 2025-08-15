import React from "react";
import Navbar from "./Component/Navbar/Navbar";
import Title from "./Component/Title/Title";
import Services from "./Component/Services/Services";
import Categories from "./Component/Categories/Categories";
import { Link } from "react-router-dom";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";



const App = () => {
  return (
    // <div>
    //   <Navbar />
    //   <AppRoutes/>
    //   <Hero />
    //   <div className="container">
    //      <Title heading="Service" subheading="Our services" />
    //     <Services />
    //     <Title heading="Categories" />
    //     <Categories />
    //     <Title heading="New Arrivals" />
    //   </div>
    // </div>
     <div>
      <Navbar/>
      <AppRoutes />
    </div>
  );
};

export default App;
