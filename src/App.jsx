import { Routes, Route, Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar.jsx";
import Footer from "./components/Footer/Footer.jsx";
import ChatWidget from "./components/ChatWidget/ChatWidget.jsx";
import ScrollToTop from "./components/Navbar/ScrollToTop.jsx";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />
      <ChatWidget />
    </>
  );
}

export default App;