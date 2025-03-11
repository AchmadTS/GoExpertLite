import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

import Soal from "./pages/Soal";
import DaftarBab from "./pages/DaftarBab";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/dashboard/*"
          element={
            <Routes>
              <Route path="soal" element={<Soal />} />
              <Route path="daftarBab/:id_bundel" element={<DaftarBab />} />
            </Routes>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
