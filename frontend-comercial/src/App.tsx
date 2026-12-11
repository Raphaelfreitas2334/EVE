
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import { BrainCircuit } from "lucide-react";

import Header from "./components/layout/Header";

import Home from "./pages/Home/Home";
import Pricing from "./pages/Pricing/Pricing";
import Features from "./pages/Features/Features";
import HowItWorks from "./pages/HowItWorks/HowItWorks";
import Demo from "./pages/Demo/Demo";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";

import "./App.css";
import "./pages/MarketingPages.css";

function MarketingFooter() {
  const location = useLocation();

  if (location.pathname === "/" || location.pathname === "/precos") {
    return null;
  }

  return (
    <footer className="marketing-footer">
      <div className="marketing-footer-inner">
        <Link to="/" className="marketing-footer-brand">
          <BrainCircuit size={25} />
          <div>
            <strong>EVE</strong>
            <span>Educational Vision Ecosystem</span>
          </div>
        </Link>

        <nav
          className="marketing-footer-links"
          aria-label="Links institucionais"
        >
          <Link to="/demo">Demonstração</Link>
          <Link to="/sobre">Sobre o EVE</Link>
          <Link to="/contato">Contato</Link>
          <Link to="/precos">Planos</Link>
        </nav>

        <span className="marketing-footer-copy">
          © {new Date().getFullYear()} EVE. Todos os direitos reservados.
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/precos" element={<Pricing />} />
        <Route path="/funcionalidades" element={<Features />} />
        <Route path="/como-funciona" element={<HowItWorks />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/sobre" element={<About />} />
        <Route path="/contato" element={<Contact />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <MarketingFooter />
    </BrowserRouter>
  );
}
