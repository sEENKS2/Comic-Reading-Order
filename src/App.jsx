import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ArcDetail from './pages/ArcDetail';
import IssueDetail from './pages/IssueDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/arc/:arcId' element={<ArcDetail />} />
        <Route path='/issue/:issueId' element={<IssueDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;