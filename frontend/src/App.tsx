import "./App.css";
import { Routes, Route } from "react-router-dom";

import HeroPage from "./pages/HeroPage";
import BookingInfoPage from "./pages/BookingInfoPage";
import AdminPage from "./pages/AdminPage";

import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/bookinginfo" element={<BookingInfoPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </>
  );
}

export default App;
