import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./component/App";
import "./css/index.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Booking from "./component/Booking";
import Header from "./component/Header";

import ScrollToSection from "./component/ScrollToSection";
import ViewAppointments from "./component/ViewAppointments";
import Appointments from "./component/Appointments";
import Footer from "./component/Footer";

ReactDOM.createRoot(document.getElementById("root")).render(

    <BrowserRouter>
    <ScrollToSection/>
      <Routes>
          <Route path="/" element={<App/>}/>
          <Route path="/Booking" element=
          {<>
          <Header/>
          <Booking/></>
          }/>

          <Route path="/viewappointments" element={
            <>
            <Header/> 
            <Appointments/>
            <Footer/>
            </>
          } />
      </Routes>
    </BrowserRouter>
);