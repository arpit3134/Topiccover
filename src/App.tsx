/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeProvider';
import { Layout } from './components/layout/Layout';
import Index from './pages/Index';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Calculators from './pages/Calculators';
import FinanceCalculators from './pages/FinanceCalculators';
import EMICalculator from './pages/EMICalculator';
import Tools from './pages/Tools';
import Topics from './pages/Topics';
import Collections from './pages/Collections';
import Search from './pages/Search';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="topic-compass-theme">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Index />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/:id" element={<ArticleDetail />} />
            <Route path="calculators" element={<Calculators />} />
            <Route path="calculators/finance" element={<FinanceCalculators />} />
            <Route path="calculators/finance/emi" element={<EMICalculator />} />
            <Route path="tools" element={<Tools />} />
            <Route path="topics" element={<Topics />} />
            <Route path="collections" element={<Collections />} />
            <Route path="search" element={<Search />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
