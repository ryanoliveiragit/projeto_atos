import { useState } from "react";
import { Button } from "@/app/components/ui/button";

export default function UseStateDemo() {
  // useState retorna [valor, função para alterar]
  const [contador, setContador] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-6">useState Demo</h1>
        
        {/* Mostra o valor atual do estado */}
        <div className="text-6xl font-bold text-blue-600 mb-6">
          {contador}
        </div>
        
        {/* Botões para alterar o estado */}
        <div className="flex gap-4 justify-center">
          <Button 
            onClick={() => setContador(contador - 1)}
            variant="outline"
          >
            -1
          </Button>
          
          <Button 
            onClick={() => setContador(contador + 1)}
          >
            +1
          </Button>
        </div>a
        
        {/* Explicação simples */}
        <div className="mt-8 text-left bg-gray-50 p-4 rounded">
          <code className="text-sm">
            const [contador, setContador] = useState(0)
          </code>
          <p className="text-sm text-gray-600 mt-2">
            • <strong>contador</strong> = valor atual<br/>
            • <strong>setContador</strong> = função para alterar<br/>
            • <strong>0</strong> = valor inicial
          </p>
        </div>
      </div>
    </div>
  );
}