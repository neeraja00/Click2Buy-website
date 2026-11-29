import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Add from "./pages/Add";
import List from "./pages/List";
import Orders from "./pages/Orders";
import Home from "./pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import Users from "./pages/Users";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Analytics from "./pages/Analytics";
import Inventory from "./pages/Inventory";
import Invoices from "./pages/Invoices";
import Categories from "./pages/Categories";
import Brands from "./pages/Brands";
import Docs from "./pages/Docs";
import Contacts from "./pages/Contacts";

function App() {
  const { token } = useSelector((state) => state.auth);

  return (
    <main className="bg-[#f0f4f8] min-h-screen font-sans flex overflow-hidden">
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="flex w-full h-screen">
                {/* Sidebar - Clean White Left Bar */}
                <div className="w-60 flex-shrink-0 hidden lg:block bg-white border-r border-gray-200/80 shadow-xs z-20">
                  <Sidebar />
                </div>

                {/* Main Content Area */}
                <div className="flex-1 bg-[#f0f4f8] overflow-hidden flex flex-col relative">
                  {/* Navbar at top */}
                  <div className="sticky top-0 z-50 bg-[#f0f4f8]/90 backdrop-blur-md">
                    <Navbar />
                  </div>

                  <div className="flex-1 overflow-y-auto px-8 py-5 scrollbar-hide">
                    {/* Routes */}
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/analytics" element={<Analytics />} />
                      <Route path="/add" element={<Add token={token} />} />
                      <Route path="/list" element={<List token={token} />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/categories" element={<Categories />} />
                      <Route path="/brands" element={<Brands />} />
                      <Route
                        path="/orders"
                        element={<Orders token={token} />}
                      />
                      <Route path="/users" element={<Users token={token} />} />
                      <Route path="/contacts" element={<Contacts />} />
                      <Route path="/invoice" element={<Invoices />} />
                      <Route path="/api-docs" element={<Docs />} />
                    </Routes>
                  </div>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </main>
  );
}

export default App;
