
import { BrowserRouter, Route, Routes } from 'react-router'
import About from './pages/About.jsx'
import Inicio from './pages/Inicio.jsx'
import NoEncontrada from './pages/NoEncontrada.jsx'
import DetallePost from './pages/DetallePost.jsx'
import ContenidoPost from './pages/ContenidoPost.jsx'
import ComentarioPost from './pages/ComentarioPost.jsx'
import AutorPost from './pages/AutorPost.jsx'
import Layout from './componentes/Layout.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts/:postId" element={<DetallePost />}>
            <Route index element={<ContenidoPost />} />
            <Route path="comentarios" element={<ComentarioPost />} />
            <Route path="autor" element={<AutorPost />} />
          </Route>
          <Route path="*" element={<NoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
