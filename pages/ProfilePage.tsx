import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { useAuthStore } from '../store/authStore';
import { Calendar, MapPin, Link as LinkIcon } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';

export const ProfilePage = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        {/* Banner */}
        <div className="h-32 gradient-primary rounded-t-xl" />

        <CardContent className="relative pt-16">
          {/* Avatar */}
          <div className="absolute -top-16 left-6">
            <div className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-950 bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <span className="text-4xl font-bold text-white">
                {user?.email?.[0].toUpperCase()}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end mb-4">
            <Button variant="secondary" onClick={() => navigate('/perfil/editar')}>Editar Perfil</Button>
          </div>

          {/* User Info */}
          <div className="space-y-3">
            <div>
              <h1 className="text-2xl font-bold">
                {user?.user_metadata?.full_name || 'Usuário TrendHub'}
              </h1>
              <p className="text-slate-500 dark:text-slate-400">
                @{user?.user_metadata?.username || 'usuario'}
              </p>
            </div>

            <p className="text-slate-600 dark:text-slate-300">
              Explorando trends e criando conteúdo incrível no TrendHub 🚀
            </p>

            <div className="flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Brasil</span>
              </div>
              <div className="flex items-center space-x-1">
                <LinkIcon className="w-4 h-4" />
                <a href="#" className="text-cyan-500 hover:underline">
                  trendhub.app
                </a>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>Membro desde 2024</span>
              </div>
            </div>

            <div className="flex space-x-6 pt-3">
              <div>
                <span className="font-bold">0</span>
                <span className="text-slate-500 dark:text-slate-400 ml-1">Seguindo</span>
              </div>
              <div>
                <span className="font-bold">0</span>
                <span className="text-slate-500 dark:text-slate-400 ml-1">Seguidores</span>
              </div>
              <div>
                <span className="font-bold">0</span>
                <span className="text-slate-500 dark:text-slate-400 ml-1">Posts</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Seus Posts</h2>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            <p>Você ainda não criou nenhum post</p>
            <Button variant="primary" className="mt-4" onClick={() => navigate('/criar')}>
              Criar Primeiro Post
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
