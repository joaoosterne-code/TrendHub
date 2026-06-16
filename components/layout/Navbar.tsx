import { Link } from 'react-router-dom';
import { Home, Compass, PlusSquare, MessageCircle, User, Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { user, signOut } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="font-bold text-xl gradient-primary-text bg-clip-text text-transparent">
              TrendHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          {user && (
            <div className="hidden md:flex items-center space-x-6">
              <Link
                to="/"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                <Home className="w-5 h-5" />
                <span>Início</span>
              </Link>
              <Link
                to="/explorar"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                <Compass className="w-5 h-5" />
                <span>Explorar</span>
              </Link>
              <Link
                to="/criar"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                <PlusSquare className="w-5 h-5" />
                <span>Criar</span>
              </Link>
              <Link
                to="/mensagens"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Mensagens</span>
              </Link>
              <Link
                to="/perfil"
                className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors"
              >
                <User className="w-5 h-5" />
                <span>Perfil</span>
              </Link>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Alternar tema"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-slate-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {user && (
              <Button variant="ghost" size="sm" onClick={signOut}>
                Sair
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {user && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
          <div className="flex items-center justify-around h-16 px-4">
            <Link to="/" className="flex flex-col items-center text-slate-600 dark:text-slate-400 hover:text-cyan-500">
              <Home className="w-6 h-6" />
              <span className="text-xs mt-1">Início</span>
            </Link>
            <Link to="/explorar" className="flex flex-col items-center text-slate-600 dark:text-slate-400 hover:text-cyan-500">
              <Compass className="w-6 h-6" />
              <span className="text-xs mt-1">Explorar</span>
            </Link>
            <Link to="/criar" className="flex flex-col items-center text-slate-600 dark:text-slate-400 hover:text-cyan-500">
              <PlusSquare className="w-6 h-6" />
              <span className="text-xs mt-1">Criar</span>
            </Link>
            <Link to="/mensagens" className="flex flex-col items-center text-slate-600 dark:text-slate-400 hover:text-cyan-500">
              <MessageCircle className="w-6 h-6" />
              <span className="text-xs mt-1">Mensagens</span>
            </Link>
            <Link to="/perfil" className="flex flex-col items-center text-slate-600 dark:text-slate-400 hover:text-cyan-500">
              <User className="w-6 h-6" />
              <span className="text-xs mt-1">Perfil</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
