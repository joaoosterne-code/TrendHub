import { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-cyan-500"></div>
          <p className="mt-4 text-slate-400 text-lg">Carregando TrendHub...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
