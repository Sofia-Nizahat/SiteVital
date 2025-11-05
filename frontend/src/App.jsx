
import { Routes, Route } from 'react-router-dom';
import LandingPage from './LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import RepoSelector from './pages/RepoSelector';
import RepoAnalysis from './pages/RepoAnalysis';
import FAQ from './pages/FAQ';
import Gamified from './pages/Gamified';
import Progress from './pages/Progress';
import Tutorials from './pages/Tutorials';
import GitHubAuthSuccess from './pages/GitHubAuthSuccess';
import './App.css';
import { AnalysisProvider } from './AnalysisContext';

function App() {
  return (
    <AnalysisProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/repo-selector" element={<RepoSelector />} />
        <Route path="/repo-analysis" element={<RepoAnalysis />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/gamified" element={<Gamified />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/tutorials" element={<Tutorials />} />
        <Route path="/github-auth-success" element={<GitHubAuthSuccess />} />
      </Routes>
    </AnalysisProvider>
  );
}

export default App;