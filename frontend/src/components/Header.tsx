import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <header className="border-b border-purple-100 bg-gradient-to-r from-purple-50 to-indigo-50">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
          Micro-blog
        </Link>

        <nav className="flex items-center gap-3 text-sm text-slate-700">
          <Link to="/" className="hover:text-purple-600 transition-colors">
            Histórias
          </Link>

          {isAuthenticated && user ? (
            <>
              <Link to={`/perfil/${user.profile.username}`} className="hover:text-purple-600 transition-colors">
                Meu Perfil
              </Link>
              <Link
                to="/post/novo"
                className="rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 font-medium text-white hover:shadow-lg transition-shadow"
              >
                Compartilhar
              </Link>
              <button
                type="button"
                onClick={logout}
                className="rounded-full border border-purple-200 px-4 py-2 hover:bg-purple-50 transition-colors"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-purple-600 transition-colors">
                Entrar
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2 font-medium text-white hover:shadow-lg transition-shadow"
              >
                Criar Conta
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
