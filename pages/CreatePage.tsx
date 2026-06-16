import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Image, Video, Hash } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { uploadImage } from '../lib/supabase';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const CreatePage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
  };

  const handlePublish = async () => {
    setError('');
    if (!user) return setError('Usuário não autenticado.');
    if (!content.trim() && !file) return setError('Adicione texto ou mídia antes de publicar.');

    setLoading(true);
    try {
      let publicUrl: string | null = null;
      let mediaType: 'image' | 'video' | 'none' = 'none';

      if (file) {
        publicUrl = await uploadImage('posts', file, user.id);
        if (publicUrl) {
          const ext = file.type;
          mediaType = ext.startsWith('video') ? 'video' : 'image';
        }
      }

      const contentToInsert = content.trim() || ' ';
      const { error: insertError } = await supabase.from('posts').insert({
        author_id: user.id,
        content: contentToInsert,
        media_url: publicUrl,
        media_type: mediaType,
      });

      if (insertError) {
        console.error('Insert post error:', insertError);
        setError(insertError.message || 'Erro ao inserir post.');
      } else {
        // navegar para perfil ou home
        navigate('/perfil');
      }
    } catch (err) {
      setError('Erro ao publicar. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Criar Novo Post</h1>
        </CardHeader>
        <CardContent className="space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full h-32 p-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
            placeholder="O que está acontecendo?"
          />

          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <Image className="w-5 h-5 text-cyan-500" />
              <span className="text-sm">Foto</span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
            </label>
            <label className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer">
              <Video className="w-5 h-5 text-blue-600" />
              <span className="text-sm">Vídeo</span>
              <input type="file" accept="video/*" onChange={handleFile} className="hidden" />
            </label>
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              <Hash className="w-5 h-5 text-violet-600" />
              <span className="text-sm">Comunidade</span>
            </button>
          </div>

          {error && <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20"><p className="text-sm text-red-500">{error}</p></div>}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <Button onClick={handlePublish} className="w-full" isLoading={loading}>
              Publicar
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
        <p>💡 Seus uploads vão para o bucket `posts` no Supabase.</p>
      </div>
    </div>
  );
};
