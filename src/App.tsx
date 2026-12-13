import './App.css'
import { BrowserRouter } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import { SessionEntry } from './utils/SessionEntry';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path="/" element={<SessionEntry />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
