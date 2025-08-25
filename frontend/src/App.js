import './App.scss';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import HomePage from './pages/HomePage';
import PlantsPage from './pages/PlantsPage';
import ProfilePage from './pages/ProfilePage';
import CartPage from './pages/CartPage';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import AuthProvider from './contexts/AuthContext';
import NotFoundPage from './pages/NotFoundPage';
import AnimalsPage from './pages/AnimalsPage';
import DecorsPage from './pages/DecorsPage';
import PlantPage from './pages/PlantPage';
import AnimalPage from './pages/AnimalPage';
import DecorPage from './pages/DecorPage';
import PurchaseHistoryPage from './pages/PurchaseHistoryPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/plants" element={<PlantsPage />} />
          <Route path="/plants/:itemId" element={<PlantPage />} />
          <Route path="/animals" element={<AnimalsPage />} />
          <Route path="/animals/:itemId" element={<AnimalPage />} />
          <Route path="/decorations" element={<DecorsPage />} />
          <Route path="/decorations/:itemId" element={<DecorPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/purchaseHistory" element={<PurchaseHistoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/registration" element={<RegistrationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
