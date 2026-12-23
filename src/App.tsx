import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useLayoutEffect } from "react";
import Index from "@/pages/Index";
import BigMarket from "@/pages/BigMarket";
import FireRegister from "@/pages/FireRegister";
import TakeRegister from "@/pages/TakeRegister";
import NotFound from "@/pages/NotFound";
import VolpayTestSuite from "@/pages/VolpayTestSuite";
import ParentPayOverview from "@/pages/ParentPayOverview";
import AICaseStudy from "@/pages/AICaseStudy";
import ConstructionERP from "@/pages/ConstructionERP";
import TechDiveHub from "@/pages/TechDiveHub";
import WorkNote from "@/pages/WorkNote";
import WorkMap from "@/pages/WorkMap";
const queryClient = new QueryClient();

function ScrollToRoute() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const aliases: Record<string, string> = {
      "current-work": "work-map",
      "recent-work-section": "work-map",
      "experience": "journey-map",
      "contact-section": "contact-map",
      "siyaratech-projects": "wm-engineering",
      "handcraft-ui": "wm-visual",
      "certification": "certification-map",
    };
    const requested = hash.slice(1);
    const target = (pathname === "/" || pathname === "/work-map") ? aliases[requested] || requested : requested;
    const element = document.getElementById(target);
    if (element) element.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToRoute />
        <Routes>
          <Route path="/" element={<WorkMap />} />
          <Route path="/classic" element={<Index />} />
          <Route path="/work-map" element={<WorkMap />} />
          <Route path="/big-market" element={<BigMarket />} />
          <Route path="/fire-register" element={<FireRegister />} />
          <Route path="/take-register" element={<TakeRegister />} />
          <Route path="/volpay-testsuite" element={<VolpayTestSuite />} />
          <Route path="/parentpay" element={<ParentPayOverview />} />
          <Route path="/work/:slug" element={<AICaseStudy />} />
          <Route path="/work/construction-erp" element={<ConstructionERP />} />
          <Route path="/work/techdivehub" element={<TechDiveHub />} />
          <Route path="/notes/:slug" element={<WorkNote />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
