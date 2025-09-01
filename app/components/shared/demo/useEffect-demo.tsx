import { useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";

export default function UseEffectDemo() {
  const [clicks, setClicks] = useState(0);

  // useEffect roda sempre que clicks muda
  useEffect(() => {
    console.log(`Você clicou ${clicks} vezes`);
  });

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-6">useEffect Demo</h1>
        
        <div className="text-4xl font-bold text-purple-600 mb-6">
          {clicks} clicks
        </div>
        
        <Button onClick={() => setClicks(clicks + 1)} className="mb-6">
          Clique aqui
        </Button>
        
        <p className="text-sm text-gray-600 mb-4">
          Abra o console (F12) e veja as mensagens!
        </p>
        
      </div>
    </div>
  );
}