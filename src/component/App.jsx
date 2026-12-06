import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import "../css/index.css";
import Header from "./Header";
import Home from "./Home";
import ImageMarquee from "./ImagerMarquee";
import CarePrinciples from "./CarePrinciples";
import Services from "./Services";
import Footer from "./Footer";
export default function App(){

  return(
    <>
      <Header/>
      <Home/>
      <CarePrinciples/>
      <ImageMarquee/>
      <Services/>
      <Footer/>
    </>
  
  )

}