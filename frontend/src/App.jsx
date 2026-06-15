import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider }  from "./context/AuthContext";
import { CartProvider }  from "./context/CartContext";

import Home        from "./pages/Home";
import Login       from "./pages/Login";
import Register    from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword/ForgotPassword";
import Menu        from "./pages/Menu/Menu";
import Cart        from "./pages/Cart/Cart";
import PlaceOrder  from "./pages/PlaceOrder/PlaceOrder";
import MyOrders    from "./pages/MyOrders/MyOrders";
import Profile     from "./pages/Profile/Profile";
import Plans       from "./pages/Plans/Plans";
import Contact     from "./pages/Contact/Contact";
import Subscribe from "./pages/Subscribe/Subscribe";
import WeeklyMenu  from "./pages/WeeklyMenu/WeeklyMenu";
import AdminDashboard from "./pages/admin/AdminDashboard/AdminDashboard";
import AdminOrders    from "./pages/admin/AdminOrders/AdminOrders";
import AdminMenu      from "./pages/admin/AdminMenu/AdminMenu";
import AdminCustomers from "./pages/admin/AdminCustomers/AdminCustomers";
import AdminSubscriptions from "./pages/admin/AdminSubscriptions/AdminSubscriptions";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/"             element={<Home />}       />
            <Route path="/login"        element={<Login />}      />
            <Route path="/register"     element={<Register />}   />
            <Route path="/forgot-password"  element={<ForgotPassword />}  />
            <Route path="/menu"         element={<Menu />}       />
            <Route path="/weekly-menu"  element={<WeeklyMenu />} />
            <Route path="/cart"         element={<Cart />}       />
            <Route path="/place-order"  element={<PlaceOrder />} />
            <Route path="/my-orders"    element={<MyOrders />}   />
            <Route path="/profile"      element={<Profile />}    />
            <Route path="/plans"        element={<Plans />}      />
            <Route path="/contact"      element={<Contact />}    />
            <Route path="/subscribe"    element={<Subscribe />}  />
            <Route path="/admin"        element={<AdminDashboard />} />
            <Route path="/admin/orders" element={<AdminOrders />}    />
            <Route path="/admin/menu"   element={<AdminMenu />}      />
            <Route path="/admin/customers" element={<AdminCustomers />} />
            <Route path="/admin/subscriptions" element={<AdminSubscriptions />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
