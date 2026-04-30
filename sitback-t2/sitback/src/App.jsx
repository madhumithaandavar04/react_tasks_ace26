import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './containers/auth-context/AuthContext';
import { CartProvider } from './containers/cart-context/CartContext';
import Header from './components/header/Header';
import ProtectedRoute from './components/protected-route/ProtectedRoute';
import './App.css';
import { ROUTES } from './utils/constants';

// Lazy loading
const Login = lazy(() => import('./screens/login/Login'));
const Shopping = lazy(() => import('./screens/shopping/Shopping'));
const Confirmation = lazy(() => import('./screens/confirmation/Confirmation'));
const Premium = lazy(() => import('./screens/premium/Premium'));
const NotFound = lazy(() => import('./screens/not-found/NotFound'));

const PageLoader = () => (
  <section className={'loader-wrapper'}>
    <div className={'loader'} />
  </section>
);

const AppLayout = ({ children, showHeader = true }) => (
  <>
    {showHeader && <Header />}
    <Suspense fallback={<PageLoader />}>
      {children}
    </Suspense>
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Navigate to={ROUTES.HOME} replace/>} />

            <Route
              path={ROUTES.LOGIN}
              element={
                <AppLayout showHeader={false}>
                  <Login />
                </AppLayout>
              }
            />

            <Route
              path={ROUTES.CATEGORIES}
              element={
                <AppLayout>
                  <Shopping />
                </AppLayout>
              }
            />

            <Route
              path={ROUTES.CONFIRM_ORDER}
              element={
                <AppLayout>
                  <Confirmation />
                </AppLayout>
              }
            />

            <Route
              path={ROUTES.PREMIUM}
              element={
                <AppLayout>
                  <ProtectedRoute>
                    <Premium />
                  </ProtectedRoute>
                </AppLayout>
              }
            />

            <Route
              path="*"
              element={
                <AppLayout>
                  <NotFound />
                </AppLayout>
              }
            />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
