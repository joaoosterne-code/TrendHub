import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { MessageCircle } from 'lucide-react';

export const MessagesPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <h1 className="text-2xl font-bold">Mensagens</h1>
        </CardHeader>
        <CardContent>
          <div className="text-center py-16">
            <MessageCircle className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Suas mensagens aparecerão aqui</h2>
            <p className="text-slate-500 dark:text-slate-400">
              Converse com outros usuários e participe de conversas privadas
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
