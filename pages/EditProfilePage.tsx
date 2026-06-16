import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { useAuthStore } from '../store/authStore';
import { supabase, uploadImage } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const EditProfilePage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setFullName(user.user_metadata?.full_name || '');
      setUsername(user.user_metadata?.username || '');
    }
  }, [user]);

  const handleSave = async () => {
    setError('');
    if (!user) return setError('Usuário não autenticado');
    setLoading(true);
    try {
      let avatarUrl: string | null = null;
      if (avatarFile) {
        avatarUrl = await uploadImage('avatars', avatarFile, user.id);
      }

      const updatePayload: any = {
        username,
        full_name: fullName,
      };
      if (avatarUrl) updatePayload.avatar_url = avatarUrl;

      const { error: upErr } = await supabase.from('profiles').upsert({ id: user.id, ...updatePayload });
      if (upErr) {
        setError(upErr.message);
      } else {
        navigate('/perfil');
      }
    } catch (err) {
      setError('Erro ao salvar perfil.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Editar Perfil</h1>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm">Nome completo</label>
            <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full input" />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Nome de usuário</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} className="w-full input" />
          </div>

          <div className="space-y-2">
            <label className="block text-sm">Avatar</label>
            <input type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] ?? null)} />
          </div>

          {error && <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20"><p className="text-sm text-red-500">{error}</p></div>}

          <div className="flex space-x-2">
            <Button onClick={handleSave} isLoading={loading}>Salvar</Button>
            <Button variant="ghost" onClick={() => navigate('/perfil')}>Cancelar</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
