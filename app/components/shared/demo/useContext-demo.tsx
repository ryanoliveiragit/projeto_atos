import { useState, createContext, useContext } from "react";
import { Button } from "@/app/components/ui/button";

// 1. Criar o Context
const UserContext = createContext<{
  user: string;
  setUser: (user: string) => void;
}>({ user: "", setUser: () => {} });

// Componente que usa o context
function Profile() {
  const { user, setUser } = useContext(UserContext);

  return (
    <div className="bg-blue-50 p-4 rounded mb-4">
      <h3 className="font-bold mb-2">Perfil do Usuário:</h3>
      <p className="text-lg">👤 {user}</p>
      <Button
        onClick={() => setUser("Maria")}
        variant="outline"
        size="sm"
        className="mt-2"
      >
        Mudar para Maria
      </Button>
    </div>
  );
}

// Outro componente que também usa o context
function Welcome() {
  const { user } = useContext(UserContext);

  return (
    <div className="bg-green-50 p-4 rounded mb-4">
      <h3 className="font-bold mb-2">Boas-vindas:</h3>
      <p className="text-lg">🎉 Olá, {user}!</p>
    </div>
  );
}

export default function UseContextDemo() {
  const [user, setUser] = useState("João");

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-2xl font-bold mb-6 text-center">useContext Demo</h1>

        {/* 2. Envolver componentes com Provider */}
        <UserContext.Provider value={{ user, setUser }}>
          <Profile />
          <Welcome />
        </UserContext.Provider>

        {/* Botão fora do context */}
        <div className="bg-gray-50 p-4 rounded">
          <Button onClick={() => setUser("Carlos")} className="w-full mb-3">
            Mudar para Carlos
          </Button>

          <div className="text-sm text-gray-600">
            <strong>Como funciona:</strong>
            <br />
            1. Context compartilha dados
            <br />
            2. Qualquer componente filho pode acessar
            <br />
            3. Não precisa passar props manualmente
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded mt-4 text-sm">
          <code>
            const {"{"} user {"}"} = useContext(UserContext);
          </code>
          <p className="text-gray-600 mt-2">Acessa dados de qualquer lugar!</p>
        </div>
      </div>
    </div>
  );
}
