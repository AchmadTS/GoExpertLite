import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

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
