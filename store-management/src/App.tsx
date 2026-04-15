import { lazy, Suspense } from 'react';
import { ErrorBoundary, type FallbackProps } from 'react-error-boundary';
import { Route, Routes } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { LoadingOrError } from './components/LoadingOrError';
import { ToastProvider } from './components/ui/Toast';
import { ThemeProvider } from './components/theme/ThemeContext';
import { useThemeAttribute } from './components/theme/useThemeAttribute';

const Dashboard = lazy(async () => import('./pages/Dashboard').then((m) => ({ default: m.default })));
const Auth = lazy(async () => import('./pages/Auth').then((m) => ({ default: m.default })));
const Orders = lazy(async () => import('./pages/Orders').then((m) => ({ default: m.default })));
const OrderDetails = lazy(async () => import('./pages/OrderDetails').then((m) => ({ default: m.default })));
const Products = lazy(async () => import('./pages/Products').then((m) => ({ default: m.default })));
const ProductDetails = lazy(async () => import('./pages/ProductDetails').then((m) => ({ default: m.default })));
const Inventory = lazy(async () => import('./pages/Inventory').then((m) => ({ default: m.default })));
const Customers = lazy(async () => import('./pages/Customers').then((m) => ({ default: m.default })));
const Promotions = lazy(async () => import('./pages/Promotions').then((m) => ({ default: m.default })));
const Reports = lazy(async () => import('./pages/Reports').then((m) => ({ default: m.default })));
const Settings = lazy(async () => import('./pages/Settings').then((m) => ({ default: m.default })));

function renderError({ error }: FallbackProps) {
  return <LoadingOrError error={error} />;
}

function PageFallback() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <LoadingOrError />
    </div>
  );
}

function ThemeApp() {
  useThemeAttribute();
  return (
    <ErrorBoundary fallbackRender={renderError}>
      <ToastProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<Auth />} index />
            <Route element={<AppLayout />}>
              <Route element={<Dashboard />} path="/dashboard" />
              <Route element={<Orders />} path="/orders" />
              <Route element={<OrderDetails />} path="/orders/:orderId" />
              <Route element={<Products />} path="/products" />
              <Route element={<ProductDetails />} path="/products/:productId" />
              <Route element={<Inventory />} path="/inventory" />
              <Route element={<Customers />} path="/customers" />
              <Route element={<Promotions />} path="/promotions" />
              <Route element={<Reports />} path="/reports" />
              <Route element={<Settings />} path="/settings" />
            </Route>
          </Routes>
        </Suspense>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <ThemeApp />
    </ThemeProvider>
  );
}
