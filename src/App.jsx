import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// استيراد الصفحات
import Home from './pages/Home';
import Listings from './pages/Listings';
import ListingDetails from './pages/ListingDetails';
import AddListing from './pages/AddListing';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Favorites from './pages/Favorites';
import EditListing from './pages/EditListing';
import Offices from './pages/Offices'; // 👈 1. تم إضافة هذا الاستيراد
import About from './pages/About'; // 👈 1. استيراد الصفحة
import Profile from './pages/Profile'; // 👈 استيراد الصفحة
import PrivacyPolicy from './pages/PrivacyPolicy'; // 👈 استيراد
import Terms from './pages/Terms'; // 👈 استيراد
import Signup from './pages/Signup'; // 👈 1. استيراد الصفحة


function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        
        {/* المحتوى المتغير */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/listings" element={<Listings />} />
            <Route path="/listings/:id" element={<ListingDetails />} />
            {/* 👈 2. تم إضافة مسار المكاتب هنا */}
            <Route path="/offices" element={<Offices />} />
            <Route path="/add-listing" element={<AddListing />} />
            <Route path="/edit-listing/:id" element={<EditListing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} /> {/* 👈 2. إضافة المسار هنا */}
            <Route path="/profile" element={<Profile />} /> {/* 👈 إضافة المسار هنا */}
            <Route path="/privacy" element={<PrivacyPolicy />} /> {/* 👈 إضافة المسار */}
            <Route path="/terms" element={<Terms />} />           {/* 👈 إضافة المسار */}
            <Route path="/signup" element={<Signup />} /> {/* 👈 2. إضافة المسار هنا */}
          </Routes>
        </main>

        <Footer />
    </div>
  );
}

export default App;