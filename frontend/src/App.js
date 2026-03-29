import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DataPage from './pages/DataPage';
import RecommendationsPage from './pages/RecommendationsPage';
import ReportPage from './pages/ReportPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/"               element={<HomePage />} />
        <Route path="/data"           element={<DataPage />} />
        <Route path="/recommendations" element={<RecommendationsPage />} />
        <Route path="/report"         element={<ReportPage />} />
      </Routes>
    </BrowserRouter>
  );
}
