import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from "./context/AuthContext";

import PublicLayout from "./layouts/PublicLayout";
import Home from "./components/Home";
import PrivateRoute from "./components/PrivateRoute";
import SEO from "./components/SEO";

const AdminLayout = React.lazy(() => import("./layouts/AdminLayout"));
const Login = React.lazy(() => import("./pages/admin/Login"));
const ResetPassword = React.lazy(() => import("./pages/admin/ResetPassword"));
const Dashboard = React.lazy(() => import("./pages/admin/Dashboard"));
const CmsPortfolio = React.lazy(() => import("./pages/admin/CmsPortfolio"));
const CmsPackages = React.lazy(() => import("./pages/admin/CmsPackages"));
const CmsReviews = React.lazy(() => import("./pages/admin/CmsReviews"));
const TestConnection = React.lazy(() => import("./pages/TestConnection"));
const ServiceDetail = React.lazy(() => import("./components/ServiceDetail"));
const DronePhotography = React.lazy(() => import("./pages/DronePhotography"));
const PortfolioGallery = React.lazy(() => import("./pages/PortfolioGallery"));

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <AuthProvider>
        <Router>
          <SEO />
          <React.Suspense fallback={<p role="status" className="p-8">Loading…</p>}>
            <Routes>
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<Home />} />
              </Route>

              <Route path="/admin" element={<AdminLayout />}>
                <Route path="login" element={<Login />} />
                <Route path="reset-password" element={<ResetPassword />} />
                <Route element={<PrivateRoute />}>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="cms/portfolio" element={<CmsPortfolio />} />
                  <Route path="cms/packages" element={<CmsPackages />} />
                  <Route path="cms/reviews" element={<CmsReviews />} />
                </Route>
              </Route>

              <Route path="/test-connection" element={<TestConnection />} />
              <Route path="/service/:id" element={<ServiceDetail />} />
              <Route path="/drone-videography" element={<DronePhotography />} />
              <Route path="/portfolio/:category" element={<PortfolioGallery />} />
            </Routes>
          </React.Suspense>
        </Router>
      </AuthProvider>
    </HelmetProvider>
  );
};

export default App;