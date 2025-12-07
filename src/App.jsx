import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/Login/LoginPage";
import Register from "./pages/Register/Register";
import Dashboard from "./pages/Dashboard/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import ProductProvider from "./context/ProductContext";
import { NotificationProvider } from "./context/NotificationContext";


function App() {
  return (
    <div>
      <NotificationProvider>
        <AuthProvider>
          <ProductProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
              </Routes>
            </BrowserRouter>
          </ProductProvider>
        </AuthProvider>
      </NotificationProvider>
    </div>
  );
}

export default App;
