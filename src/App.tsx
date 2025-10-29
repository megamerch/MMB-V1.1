import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Layout from './components/Layout';

// Auth components
import SignIn from './components/Auth/SignIn';
import SignUp from './components/Auth/SignUp';
import ResetPassword from './components/Auth/ResetPassword';

// Page components
import Products from './pages/Products';
import Success from './pages/Success';
import Cancel from './pages/Cancel';
import OrderList from './components/Orders/OrderList';
import OrderForm from './components/Orders/OrderForm';
import OrderBasket from './components/Orders/OrderBasket';
import AdminDashboard from './components/Admin/AdminDashboard';
import UserManagement from './components/Admin/UserManagement';
import Settings from './components/Settings/Settings';
import Debug from './pages/Debug';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/success" element={<Success />} />
          <Route path="/cancel" element={<Cancel />} />

          {/* Protected routes */}
          <Route path="/orders/new" element={
            <PrivateRoute>
              <Layout>
                <OrderForm />
              </Layout>
            </PrivateRoute>
          } />

          <Route path="/orders" element={
            <PrivateRoute>
              <Layout>
                <OrderList />
              </Layout>
            </PrivateRoute>
          } />

          <Route path="/" element={
            <PrivateRoute>
              <Layout>
                <OrderForm />
              </Layout>
            </PrivateRoute>
          } />

          <Route path="/dashboard" element={
            <PrivateRoute>
              <Layout>
                <OrderForm />
              </Layout>
            </PrivateRoute>
          } />
          
          <Route path="/products" element={
            <PrivateRoute>
              <Layout>
                <Products />
              </Layout>
            </PrivateRoute>
          } />
          
          <Route path="/basket" element={
            <PrivateRoute>
              <Layout>
                <OrderBasket />
              </Layout>
            </PrivateRoute>
          } />
          
          <Route path="/admin" element={
            <PrivateRoute adminOnly>
              <Layout>
                <AdminDashboard />
              </Layout>
            </PrivateRoute>
          } />
          
          <Route path="/admin/users" element={
            <PrivateRoute adminOnly>
              <Layout>
                <UserManagement />
              </Layout>
            </PrivateRoute>
          } />
          <Route path="/settings" element={
            <PrivateRoute>
              <Layout>
                <Settings />
              </Layout>
            </PrivateRoute>
          } />
          
          <Route path="/debug" element={
            <PrivateRoute adminOnly>
              <Layout>
                <Debug />
              </Layout>
            </PrivateRoute>
          } />
          
          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/signin" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;