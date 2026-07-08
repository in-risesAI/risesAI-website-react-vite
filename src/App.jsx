import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import HighlightsPage from './pages/HighlightsPage';

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout
            title="rises.AI — AI-Powered Healthcare Diagnostics, at Scale"
            description="rises.AI builds AI-powered clinical decision support for TB, pulmonary disease and breast cancer screening, deployed at scale across India."
          >
            <HomePage />
          </Layout>
        }
      />
      <Route
        path="/highlights"
        element={
          <Layout
            title="Highlights — rises.AI in the News, on Global Platforms & Recognised by Institutions"
            description="Highlights from the rises.AI journey — recognised by NITI Aayog, ICMR, the Stop TB Partnership and 25+ institutions, in the news and on global platforms."
          >
            <HighlightsPage />
          </Layout>
        }
      />
    </Routes>
  );
}
