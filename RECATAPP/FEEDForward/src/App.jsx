import React from 'react'
import Navbar from './component/Navbar'
import HomePage from './component/HomePage';
import FoodPostPage from './component/FoodPostPage';
// import ProfilePage from './pages/ProfilePage';
import Footer from './component/Footer';
// import Notifications from './components/Notifications';
// import AboutPage from './component/About'


import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
function App() {
  return (
    <Router>
    <Navbar />
    <Routes>
      <Route path="/" exact element={<HomePage></HomePage>} />
      <Route path="/food-post" element={<FoodPostPage/>} />
      {/* <Route path="/about" element={<AboutPage/>} /> */}
      {/* <Route path="/profile" element={<ProfilePage/>} /> */}
    </Routes>
    {/* <Notifications /> */}
    <Footer />
  </Router>
  )
}

export default App