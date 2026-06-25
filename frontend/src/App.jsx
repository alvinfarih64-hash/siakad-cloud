import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Mahasiswa from "./pages/Mahasiswa";
import MataKuliah from "./pages/Matakuliah";
import Nilai from "./pages/Nilai";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/Mahasiswa" element={<Mahasiswa />} />
        <Route path="/matakuliah" element={<MataKuliah />} />
        <Route path="/nilai" element={<Nilai />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;