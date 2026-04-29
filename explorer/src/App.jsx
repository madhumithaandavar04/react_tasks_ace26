import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './pages/Home/Home';
import ContactForm from './components/ContactForm/ContactForm';
import Details from './pages/Details/Details';

function App() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/home" element={<Home />} />
                <Route path="/details/:placeName" element={<Details />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            <ContactForm />
        </BrowserRouter>
    );
}

export default App;
