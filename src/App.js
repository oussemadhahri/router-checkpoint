import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Description from './pages/Description';
import Erreur from './pages/Erreur';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<Description />} />
        <Route path="*" element={<Erreur />} /> {/* <-- route 404 */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;