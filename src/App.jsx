// src/App.jsx

import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ErrorBoundary from "./Components/ErrorBoundary";

// Lazy loaded pages
const Home = lazy(() => import("./Pages/Home"));
const About = lazy(()=> import('./Pages/About'))
const Services = lazy(() => import("./Pages/Services"));
const Projects = lazy(() => import("./pages/Projects"));
const GetInTouch = lazy(() => import("./Pages/GetInTouch"));
const ErrorFallback = lazy(() => import("./Pages/ErrorFallback"));

// Loading Spinner Component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center min-h-screen bg-white pt-20">
    <div className="flex flex-col items-center gap-4">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-lightGreyish border-t-4 border-t-deepGreen"></div>
      <p className="text-deepGreen font-semibold text-lg">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white">
        {/* Navbar */}
        <Navbar />

        {/* Main Content */}
        <main className="flex-grow pt-20">
          <ErrorBoundary fallback={<ErrorFallback />}>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/getintouch" element={<GetInTouch />} />
                <Route path="*" element={<ErrorFallback />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
