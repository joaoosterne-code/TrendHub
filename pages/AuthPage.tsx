import { useState } from 'react';
import { LoginForm } from '../components/auth/LoginForm';
import { SignupForm } from '../components/auth/SignupForm';

export const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-block w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-4">
            <span className="text-white font-bold text-3xl">T</span>
          </div>
              <h1 className="text-4xl font-bold gradient-primary-text bg-clip-text text-transparent mb-2">
            TrendHub
          </h1>
          <p className="text-slate-400">
            A rede social de trends e desafios criativos
          </p>
        </div>

        {isLogin ? (
          <LoginForm onToggleMode={() => setIsLogin(false)} />
        ) : (
          <SignupForm onToggleMode={() => setIsLogin(true)} />
        )}
      </div>
    </div>
  );
};
