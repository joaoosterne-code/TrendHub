import { useState, useEffect, useRef } from 'react';
import { supabase } from '../../lib/supabase';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Card, CardContent, CardHeader } from '../ui/Card';

interface SignupFormProps {
  onToggleMode: () => void;
}

export const SignupForm = ({ onToggleMode }: SignupFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [lastSentAt, setLastSentAt] = useState<number | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const submittingRef = useRef(false);

  const COOLDOWN_SECONDS = 60; // tempo mínimo entre envios (segundos)

  useEffect(() => {
    const raw = localStorage.getItem('signup_last_sent');
    if (raw) {
      const ts = Number(raw);
      if (!Number.isNaN(ts)) setLastSentAt(ts);
    }

    let timer: number | undefined;
    const update = () => {
      const now = Date.now();
      if (lastSentAt) {
        const elapsed = Math.floor((now - lastSentAt) / 1000);
        const remaining = Math.max(0, COOLDOWN_SECONDS - elapsed);
        setCooldown(remaining);
      } else {
        setCooldown(0);
      }
    };

    update();
    timer = window.setInterval(update, 1000);
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [lastSentAt]);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (cooldown > 0) {
      setError(`Aguarde ${cooldown}s antes de reenviar o email de verificação.`);
      return;
    }
    // previne reentrância síncrona (double-submit)
    if (submittingRef.current) return;
    submittingRef.current = true;
    setLoading(true);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username,
            full_name: fullName,
          },
        },
      });

      if (error) {
        // Mensagem amigável para rate limit
        if (error.message && /rate limit|rate limited|exceeded/i.test(error.message)) {
          setError('Limite de envios de email atingido. Aguarde alguns minutos antes de tentar novamente.');
        } else {
          setError(error.message);
        }
      } else {
        // marca timestamp para cooldown local
        const now = Date.now();
        try {
          localStorage.setItem('signup_last_sent', String(now));
        } catch {
          // ignore
        }
        setLastSentAt(now);
        setSuccess(true);
      }
    } catch (err) {
      setError('Erro ao criar conta. Tente novamente mais tarde.');
      // opcional: console.error(err);
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Card className="w-full max-w-md">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Conta criada com sucesso!</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-4">
            Verifique seu email para confirmar a conta.
          </p>
          <Button onClick={onToggleMode} variant="ghost" className="w-full">
            Voltar ao Login
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <h2 className="text-2xl font-bold text-center gradient-primary-text bg-clip-text text-transparent">
          Criar Conta no TrendHub
        </h2>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignup} className="space-y-4">
          <Input
            label="Nome completo"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Seu nome"
            required
          />
          <Input
            label="Nome de usuário"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
            placeholder="usuario123"
            required
            minLength={3}
            maxLength={30}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            required
          />
          <Input
            label="Senha"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
          />
          
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <p className="text-sm text-red-500">{error}</p>
            </div>
          )}

          {cooldown > 0 && !error && (
            <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20">
              <p className="text-sm text-yellow-600">Aguarde {cooldown}s antes de reenviar o email de verificação.</p>
            </div>
          )}

          <Button type="submit" className="w-full" isLoading={loading} disabled={loading || cooldown > 0}>
            Criar Conta
          </Button>

          <div className="text-center">
            <button
              type="button"
              onClick={onToggleMode}
              className="text-sm text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              Já tem conta? Faça login
            </button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
