/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Locations from './pages/Locations';
import Menu from './pages/Menu';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/locations" replace />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/menu" element={<Menu />} />
          {/* Fallback to locations */}
          <Route path="*" element={<Navigate to="/locations" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}
