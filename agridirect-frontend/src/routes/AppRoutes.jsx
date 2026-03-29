import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Notifications from '../pages/notifications/Notifications';
import Profile from '../pages/profile/Profile';
import Home            from '../pages/Home';
import Login           from '../pages/auth/Login';
import Register        from '../pages/auth/Register';
import ProductList     from '../pages/products/ProductList';
import ProductDetail   from '../pages/products/ProductDetail';
import AddProduct      from '../pages/products/AddProduct';
import FarmerDashboard from '../pages/dashboard/FarmerDashboard';
import BuyerDashboard  from '../pages/dashboard/BuyerDashboard';
import AdminDashboard  from '../pages/dashboard/AdminDashboard';
import OrderList       from '../pages/orders/OrderList';
import OrderDetail     from '../pages/orders/OrderDetail';
import Checkout        from '../pages/orders/Checkout';
import FarmerProducts  from '../pages/farmer/FarmerProducts';
import FarmerOrders    from '../pages/farmer/FarmerOrders';
import BuyerProducts   from '../pages/buyer/BuyerProducts';
import BuyerOrders     from '../pages/buyer/BuyerOrders';
import AdminUsers      from '../pages/admin/AdminUsers';


function PrivateRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" />;
  return children;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/"         element={<Home />} />
      <Route path="/login"    element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/products"     element={<ProductList />} />
      <Route path="/products/:id" element={<ProductDetail />} />

      {/* Farmer Routes */}
      <Route path="/dashboard/farmer" element={<PrivateRoute roles={['farmer','admin']}><FarmerDashboard /></PrivateRoute>} />
      <Route path="/farmer/products"  element={<PrivateRoute roles={['farmer','admin']}><FarmerProducts /></PrivateRoute>} />
      <Route path="/farmer/orders"    element={<PrivateRoute roles={['farmer','admin']}><FarmerOrders /></PrivateRoute>} />
      <Route path="/products/add"     element={<PrivateRoute roles={['farmer','admin']}><AddProduct /></PrivateRoute>} />

      {/* Buyer Routes */}
      <Route path="/dashboard/buyer" element={<PrivateRoute roles={['buyer','admin']}><BuyerDashboard /></PrivateRoute>} />
      <Route path="/buyer/products"  element={<PrivateRoute roles={['buyer']}><BuyerProducts /></PrivateRoute>} />
      <Route path="/buyer/orders"    element={<PrivateRoute roles={['buyer','admin']}><BuyerOrders /></PrivateRoute>} />
      <Route path="/checkout"        element={<PrivateRoute roles={['buyer']}><Checkout /></PrivateRoute>} />

<Route path="/profile" element={<PrivateRoute roles={['farmer','buyer','admin']}><Profile /></PrivateRoute>} />
      <Route path="/notifications" element={<PrivateRoute roles={['farmer','buyer','admin']}><Notifications /></PrivateRoute>} />
      {/* Admin Routes */}
      <Route path="/dashboard/admin" element={<PrivateRoute roles={['admin']}><AdminDashboard /></PrivateRoute>} />
      <Route path="/admin/users"     element={<PrivateRoute roles={['admin']}><AdminUsers /></PrivateRoute>} />
      <Route path="/orders"          element={<PrivateRoute roles={['admin','farmer','buyer']}><OrderList /></PrivateRoute>} />
      <Route path="/orders/:id"      element={<PrivateRoute roles={['admin','farmer','buyer']}><OrderDetail /></PrivateRoute>} />
    </Routes>
  );
}