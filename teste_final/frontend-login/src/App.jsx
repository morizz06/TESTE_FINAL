import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import Login from "./pages/Login";
import CadastroUsuario from "./pages/CadastroUsuario";
import Alunos from "./pages/Alunos";
import Layout from "./components/Layout/Layout";
import Categorias from "./pages/Categorias";
import Filmes from "./pages/Filmes";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/cadastro" element={<CadastroUsuario />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/alunos" element={<Alunos />} />
          <Route path="/categorias" element={<Categorias />} />
          <Route path="/filmes" element={<Filmes />} />
        </Route>
      </Route>

      <Route path="*" element={<Login />} />
    </Routes>
  );
}
