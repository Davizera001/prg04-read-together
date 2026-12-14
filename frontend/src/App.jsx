import { Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Books from './pages/Books';
import BookDetail from './pages/BookDetail';
import Library from './pages/Library';
import UserProfile from './pages/UserProfile';
import MyProfile from './pages/MyProfile';
import NotFound from './pages/NotFound';

function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main id="conteudo"><Outlet /></main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Login e cadastro têm cabeçalho próprio */}
      <Route path="/login" element={<Login />} />
      <Route path="/cadastro" element={<Register />} />

      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="livros" element={<Books />} />
        <Route path="livros/:id" element={<BookDetail />} />
        <Route path="usuarios/:username" element={<UserProfile />} />
        <Route element={<ProtectedRoute />}>
          <Route path="biblioteca" element={<Library />} />
          <Route path="perfil" element={<MyProfile />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
