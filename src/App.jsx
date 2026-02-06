import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Main from "./Components/Main";
import Footer from "./Components/Footer";

// Import the Registration components (Adjust paths if necessary)
import HotelRegistration from "./Components/Afiliados/HotelRegistration";
import DriverRegistration from "./Components/Afiliados/DriverRegistration";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header />
        
        {/* The Routes logic replaces the static content */}
        <Routes>
          {/* HOME PAGE ROUTE */}
          <Route 
            path="/" 
            element={
              <Main>
                <h2 className="text-2xl font-semibold text-blue-700">Welcome 🎟️</h2>
                <p className="mt-4 text-gray-600">
                  Explore Hotels, Destinations and manage your Tickets.
                </p>
              </Main>
            } 
          />

          {/* AFFILIATE ROUTES */}
          <Route path="/hotel-registration" element={<HotelRegistration />} />
          <Route path="/driver-registration" element={<DriverRegistration />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;