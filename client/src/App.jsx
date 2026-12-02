import { Routes, Route } from 'react-router';

import './personalcss/Gatherelle.css';

import Header from './components/Header.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import PlannerInquiryPage from './pages/PlannerInquiryPage.jsx';
import HelpCenter from './pages/HelpCenter.jsx';

import AdminPage from './pages/AdminPage.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminSignup from './pages/AdminSignup.jsx';
import AdminProfile from './pages/AdminProfile.jsx';
import InquiryDetails from './pages/InquiryDetails.jsx';

function App() {

  return (

    <>

      <Header />

      <Routes>

        {/* PUBLIC PAGES */}

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/planners"
          element={<PlannerInquiryPage />}
        />

        <Route
          path="/inquiry"
          element={<PlannerInquiryPage />}
        />

        <Route
          path="/help"
          element={<HelpCenter />}
        />


        {/* ADMIN AUTHENTICATION */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/signup"
          element={<AdminSignup />}
        />


        {/* PROTECTED ADMIN PAGES */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/profile"
          element={
            <ProtectedRoute>
              <AdminProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/inquiries/:id"
          element={
            <ProtectedRoute>
              <InquiryDetails />
            </ProtectedRoute>
          }
        />

      </Routes>

    </>

  );
}

export default App;