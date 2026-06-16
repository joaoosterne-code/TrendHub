import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { TrendingUp, Users, Zap } from 'lucide-react';

export const HomePage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold mb-4">
          Bem-vindo ao <span className="gradient-primary-text bg-clip-text text-transparent">TrendHub</span>
        </h1>
        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Descubra trends, participe de desafios e conecte-se com comunidades criativas
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="text-center">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-6 h-6 text-cyan-500" />
            </div>
            <h3 className="font-bold text-lg">Trends em Alta</h3>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 dark:text-slate-400 text-center">
              Fique por dentro das tendências mais quentes e viralize seu conteúdo
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mx-auto mb-3">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-bold text-lg">Comunidades</h3>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 dark:text-slate-400 text-center">
              Crie e participe de comunidades sobre seus interesses favoritos
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="text-center">
            <div className="w-12 h-12 rounded-full bg-violet-600/20 flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-violet-600" />
            </div>
            <h3 className="font-bold text-lg">Desafios</h3>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 dark:text-slate-400 text-center">
              Participe de desafios criativos e mostre seu talento
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Feed Preview */}
      <Card>
        <CardHeader>
          <h2 className="text-2xl font-bold">Feed Principal</h2>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-slate-500 dark:text-slate-400">
            <p className="text-lg">Configure seu Supabase para ver o feed em ação!</p>
            <p className="mt-2 text-sm">
              Adicione as credenciais no arquivo <code className="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded">.env</code>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
