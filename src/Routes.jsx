import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TokenomicsDashboard from './pages/tokenomics-dashboard';
import RoadmapExperience from './pages/roadmap-experience';
import MerchandiseStore from './pages/merchandise-store';
import NFTCollectionGallery from './pages/nft-collection-gallery';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/tokenomics-dashboard" element={<TokenomicsDashboard />} />
        <Route path="/roadmap-experience" element={<RoadmapExperience />} />
        <Route path="/merchandise-store" element={<MerchandiseStore />} />
        <Route path="/nft-collection-gallery" element={<NFTCollectionGallery />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
