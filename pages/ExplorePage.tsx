import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Search } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export const ExplorePage = () => {
  const [categorias, setCategorias] = useState<Array<any>>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const fetch = async () => {
      const { data, error } = await supabase.from('communities').select('*').order('created_at', { ascending: false }).limit(50);
      if (!error && data) setCategorias(data);
    };
    fetch();
  }, []);

  const filtered = categorias.filter((c) => c.titulo.toLowerCase().includes(query.toLowerCase()) || c.categoria.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-4">Explorar Comunidades</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            placeholder="Buscar comunidades, trends, pessoas..."
            className="pl-10"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">Comunidades</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((cat) => (
            <Card
              key={cat.id}
              className="cursor-pointer hover:scale-105 transition-transform"
            >
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 rounded-2xl bg-slate-200 dark:bg-slate-800 flex items-center justify-center mx-auto mb-3`}>
                  <span className="text-3xl">{cat.titulo?.[0] ?? 'C'}</span>
                </div>
                <h3 className="font-semibold">{cat.titulo}</h3>
                <p className="text-sm text-slate-500">{cat.categoria}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Trends em Alta</h2>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <p>Comunidades carregadas do Supabase.</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
