import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";

import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";
import NotFound from "./pages/NotFound";

import AnalysisLoading from "./pages/analysis-loading";
import FriendsComparison from "./pages/friends-comparison";
import Login from "./pages/login";
import PersonaSelection from "./pages/persona-selection";
import RoastCardSharing from "./pages/roast-card-sharing";
import RoastResults from "./pages/roast-results";


const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Login />} />
        <Route path="/analysis-loading" element={<AnalysisLoading />} />
        <Route path="/friends-comparison" element={<FriendsComparison />} />
        <Route path="/login" element={<Login />} />
        <Route path="/persona-selection" element={<PersonaSelection />} />
        <Route path="/roast-card-sharing" element={<RoastCardSharing />} />
        <Route path="/roast-results" element={<RoastResults />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
