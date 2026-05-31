
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
 const { isAuthenticated, user, logout } = useAuth()

 return (
  <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
   <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
    <Link to="/" className="text-3xl font-black tracking-tight">
      BLOG<span className="text-violet-400">X</span>
    </Link>

    <nav className="flex items-center gap-3">
      <Link to="/" className="rounded-full px-4 py-2 hover:bg-white/10">Feed</Link>

      {isAuthenticated ? <>
        <Link to={`/perfil/${user?.profile.username}`} className="rounded-full px-4 py-2 hover:bg-white/10">Perfil</Link>
        <Link to="/post/novo" className="rounded-full bg-violet-600 px-5 py-2 font-semibold">Criar Post</Link>
        <button onClick={logout} className="rounded-full border border-white/10 px-4 py-2">Sair</button>
      </> : <>
        <Link to="/login">Entrar</Link>
        <Link to="/register" className="rounded-full bg-violet-600 px-5 py-2 font-semibold">Cadastrar</Link>
      </>}
    </nav>
   </div>
  </header>
 )
}
