'use client';

import { createContext, useContext, useState, ReactNode } from "react";
// 1. Definir o tipo
type UserContextType = {
  user: string;
  setUser: (user: string) => void;
};

// 2. Criar e exportar o contexto
export const UserContext = createContext<UserContextType | undefined>(undefined);

// 3. Hook personalizado
export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser deve ser usado dentro de UserProvider");
  }
  return context;
}

