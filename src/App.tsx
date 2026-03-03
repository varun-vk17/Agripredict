import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from '@/context/AppContext';
import { Layout } from '@/components/layout/Layout';

const Dashboard = lazy(() => import('@/pages/Dashboard'));
const Commodities = lazy(() => import('@/pages/Commodities'));
const Predictions = lazy(() => import('@/pages/Predictions'));
const Alerts = lazy(() => import('@/pages/Alerts'));

const Spinner = () => (
  <div className="flex items-center justify-center h-64">
    <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-400 rounded-full animate-spin" />
  </div>
);

const App: React.FC = () => (
  <BrowserRouter>
    <AppProvider>
      <Layout>
        <Suspense fallback={<Spinner />}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/commodities" element={<Commodities />} />
            <Route path="/predict" element={<Predictions />} />
            <Route path="/alerts" element={<Alerts />} />
          </Routes>
        </Suspense>
      </Layout>
    </AppProvider>
  </BrowserRouter>
);

export default App;
