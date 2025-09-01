'use client'
import { ReactNode, useState } from "react";
import { UserContext } from "../../UserContext";

// 4. PROVIDER provedor para toda a aplicação
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState("João");
  
  // Este é o valor que vai ser compartilhado
  const value = {
    user,
    setUser
  };
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}