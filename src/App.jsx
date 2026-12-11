import { useState, useEffect } from "react";
import { Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import { supabase } from "./supabase.js";

import Home from "./pages/Home.jsx";
import Services from "./pages/Services.jsx";
import ServiceDetails from "./pages/ServiceDetails.jsx";
import Request from "./pages/Request.jsx";
import Categories from "./pages/Categories.jsx";
import Providers from "./pages/Providers.jsx";
import OfferService from "./pages/OfferService.jsx";
import HowItWorks from "./pages/HowItWorks.jsx";
import Faq from "./pages/Faq.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Admin from "./pages/Admin.jsx";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(undefined); // undefined = still checking, null = logged out
  const [isAdmin, setIsAdmin] = useState(null);
  const location = useLocation();

  // keep the logged in user in state
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  // check if the logged in user is in the admins table
  useEffect(() => {
    if (!user) {
      setIsAdmin(user === null ? false : null);
      return;
    }
    supabase
      .from("admins")
      .select("user_id")
      .eq("user_id", user.id)
      .then(({ data }) => setIsAdmin(!!data && data.length > 0));
  }, [user]);

  // close the menu and go to the top when the page changes
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <>
      <header>
        <div className="container top">
          <Link className="brand" to="/">
            <img src="logo.png" alt="Borg El Arab Technological University" />
            <span>Student Services<br />Marketplace</span>
          </Link>
          <button id="menuBtn" onClick={() => setMenuOpen(!menuOpen)}>Menu</button>
        </div>
        <nav className={menuOpen ? "open" : ""}>
          <div className="container">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/services">Services</NavLink>
            <NavLink to="/categories">Categories</NavLink>
            <NavLink to="/providers">Providers</NavLink>
            <NavLink to="/request">Request</NavLink>
            <NavLink to="/offer-service">Offer Service</NavLink>
            <NavLink to="/how-it-works">How It Works</NavLink>
            <NavLink to="/faq">FAQ</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            {isAdmin && <NavLink to="/admin">Admin</NavLink>}
            {user ? (
              <button onClick={() => supabase.auth.signOut()}>
                Logout {user.user_metadata?.name ? "(" + user.user_metadata.name + ")" : ""}
              </button>
            ) : (
              <>
                <NavLink to="/login">Login</NavLink>
                <NavLink to="/register">Sign Up</NavLink>
              </>
            )}
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/service/:id" element={<ServiceDetails />} />
        <Route path="/request" element={<Request />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/providers" element={<Providers />} />
        <Route path="/offer-service" element={<OfferService />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login user={user} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<Admin user={user} isAdmin={isAdmin} />} />
      </Routes>

      <footer>
        <p>Web Development I Project - Borg El Arab Technological University</p>
        <p><Link to="/faq">FAQ</Link> | <Link to="/about">About</Link> | <Link to="/contact">Contact</Link></p>
      </footer>
    </>
  );
}

export default App;
