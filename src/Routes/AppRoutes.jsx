import React from "react";
import Men from "../Component/Pages/Men";
import Women from "../Component/Pages/Women";
import Kids from "../Component/Pages/Kids";
import Login from "../Component/Pages/Login";
import { Routes, Route } from "react-router-dom";
import Home from "../Home/Home";
import Services from "../Component/Services/Services";
import Categories from "../Component/Categories/Categories";
import Signup from "../Component/Signup/Signup";
import Welcome from "../Component/Welcome/Welcome";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/services" element={<Services />}></Route>
      <Route path="/categories" element={<Categories/>}></Route>
      <Route path="/men" element={<Men />}></Route>
      <Route path="/women" element={<Women />}></Route>
      <Route path="/kids" element={<Kids />}></Route>
      <Route path="/login" element={<Login />}></Route>
      <Route path="/signup" element={<Signup/>}></Route>
      <Route path="/welcome" element={<Welcome/>}></Route>
    </Routes>
  );
};

export default AppRoutes;
