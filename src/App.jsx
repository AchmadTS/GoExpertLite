import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

import Soal from "./pages/Soal";
import DaftarBab from "./pages/DaftarBab";
import SubBab from "./pages/SubBab";
import Bundel from "./pages/Bundel";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard/soal" />} />

        <Route
          path="/dashboard/*"
          element={
            <Routes>
              <Route path="soal" element={<Soal />} />
              <Route path="daftarBab/:id_bundel" element={<DaftarBab />} />
              <Route path="subBab/:id_bundel/:kode_bab" element={<SubBab />} />
              <Route path="bundel/:id_bundel" element={<Bundel />} />
            </Routes>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
