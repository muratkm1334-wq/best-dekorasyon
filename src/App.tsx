import { useEffect, useState } from "react";
import { BrowserRouter, HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { I18nProvider } from "./i18n/I18nProvider";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppWidget } from "./components/WhatsAppWidget";
import { QuoteModal } from "./components/QuoteModal";
import { MobileNav } from "./components/MobileNav";
import { Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";
import { CustomCursor } from "./components/CustomCursor";
import { CookieBanner } from "./components/CookieBanner";
import { ThemeToggle } from "./components/ThemeToggle";
import { Home } from "./pages/Home";
import { Services } from "./pages/Services";
import { Projects } from "./pages/Projects";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Admin } from "./pages/Admin";

const Router = typeof window !== "undefined" && window.location.protocol === "file:" ? HashRouter : BrowserRouter;

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function Layout() {
  const loc = useLocation();
  const isAdmin = loc.pathname.startsWith("/admin");
  const [quoteOpen, setQuoteOpen] = useState(false);

  if (isAdmin) {
    return (
      <Routes>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    );
  }

  return (
    <>
      <ScrollProgress />
      <Navbar onQuote={() => setQuoteOpen(true)} />
      <main>
        <Routes>
          <Route path="/" element={<Home onQuote={() => setQuoteOpen(true)} />} />
          <Route path="/services" element={<Services onQuote={() => setQuoteOpen(true)} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home onQuote={() => setQuoteOpen(true)} />} />
        </Routes>
      </main>
      <Footer />
      <MobileNav />

      {/* Floating WhatsApp (replaces call-only buttons) */}
      <div className="fixed bottom-20 z-40 right-5 rtl:right-auto rtl:left-5">
        <WhatsAppWidget />
      </div>

      {/* Theme toggle in bottom-left */}
      <div className="fixed bottom-5 left-5 z-40 hidden sm:block">
        <ThemeToggle />
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <CookieBanner />
      <CustomCursor />
    </>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <I18nProvider>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <Router>
        <ScrollToTop />
        <Layout />
      </Router>
    </I18nProvider>
  );
}
