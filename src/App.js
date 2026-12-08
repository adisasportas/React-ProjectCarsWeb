import { Routes, Route } from 'react-router-dom';
import NavBar from './components/navbar/NavBar';
import Footer from './components/footer/Footer';
import HomePage from './components/screens/HomePage';
import AboutMe from './components/screens/AboutMe';
import AddCar from './components/screens/AddCar';
import CarSearch from './components/screens/CarSearch';
import ContactUs from './components/screens/ContactUs';

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/AboutMe" element={<AboutMe />} />
        <Route path="/Cars" element={<AddCar />} />
        <Route path="/CarsSearch" element={<CarSearch />} />
        <Route path="/ConnectUs" element={<ContactUs />} />
        <Route path="*" element={<h3 className="text-center">404 - page not found!</h3>} />
      </Routes>
      <Footer />
    </>
  );
}
