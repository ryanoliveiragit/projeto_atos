'use client';

import { useUser } from "@/app/context/UserContext";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Shuffle } from "lucide-react";
import { Sidebar } from "@/app/components/shared/sidebar/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const nomes = [
  "Ana", "Ryan", "Matheus", "Lua", "Dione", "Gaby", 
  "Gabriel", "Helena", "Igor", "Juliana", "Kevin", "Larissa",
  "Marcos", "Natália", "Otávio", "Paula", "Rafael", "Sofia",
  "Thiago", "Valentina", "Wesley", "Yasmin", "Zeca"
];

export default function Profile() {
  const { user, setUser } = useUser();
  
  const gerarNomeAleatorio = () => {
    const nomeAtual = user;
    let novoNome;
    
    // Garante que não vai repetir o mesmo nome
    do {
      novoNome = nomes[Math.floor(Math.random() * nomes.length)];
    } while (novoNome === nomeAtual && nomes.length > 1);
    
    setUser(novoNome);
  };

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="md:ml-64 p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Exemplo do useContext e useState
            </h1>
            <p className="text-muted-foreground">
              Demonstração prática dos hooks do React
            </p>
          </div>

          {/* Profile Card */}
          <Card className="shadow-lg hover:shadow-xl transition-all duration-300 border-border">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto mb-4">
                <Avatar className="w-20 h-20 mx-auto border-4 border-primary/10">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl font-semibold">
                    {getUserInitials(user)}
                  </AvatarFallback>
                </Avatar>
              </div>
              
              <CardTitle className="text-2xl font-bold text-card-foreground">
                Perfil do Usuário
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Gerencie suas informações pessoais
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* User Info Section */}
              <div className="text-center space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className="text-lg px-4 py-2 bg-secondary text-secondary-foreground"
                  >
                    👤 {user}
                  </Badge>
                </div>
                
                <p className="text-sm text-muted-foreground">
                  Usuário atual do sistema
                </p>

                <div className="flex justify-center space-x-4 text-sm">
                  <div className="text-center">
                    <div className="font-semibold text-foreground">Online</div>
                    <div className="text-muted-foreground">Status</div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold text-foreground">Ativo</div>
                    <div className="text-muted-foreground">Conta</div>
                  </div>
                </div>
              </div>
              
              {/* Action Button */}
              <Button 
                onClick={gerarNomeAleatorio}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 transform hover:scale-105"
                size="lg"
              >
                <Shuffle className="w-4 h-4 mr-2" />
                Gerar Nome Aleatório
              </Button>
              
              {/* Info Box */}
              <div className="bg-muted/50 p-4 rounded-lg border border-border/50">
                <div className="text-sm text-muted-foreground">
                  <strong className="text-foreground">💡 Dica:</strong> Clique no botão acima para sortear um novo nome da lista de {nomes.length} opções disponíveis!
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                <div className="text-center p-3 bg-card rounded-lg border border-border">
                  <div className="text-xl font-semibold text-card-foreground">{nomes.length}</div>
                  <div className="text-sm text-muted-foreground">Nomes Disponíveis</div>
                </div>
                <div className="text-center p-3 bg-card rounded-lg border border-border">
                  <div className="text-xl font-semibold text-card-foreground">React</div>
                  <div className="text-sm text-muted-foreground">Framework</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}