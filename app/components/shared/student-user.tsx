"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/app/components/ui/card";
import { Mail } from "lucide-react";

//tipagem das propriedades do componente
export type StudentUserProps = {
  name: string;
  email: string;
};

export default function StudentUser({ name, email }: StudentUserProps) {
  const [user, setUser] = React.useState<StudentUserProps>({ name, email });
  return (
    <Card className="max-w-md rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-semibold leading-tight">
          {user.name}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex items-center gap-2 text-sm">
        <Mail className="size-4" aria-hidden />
        <a
          href={`mailto:${user.email}`}
          className="underline underline-offset-4 hover:no-underline focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded"
          aria-label={`Enviar e-mail para ${user.email}`}
        >
          {user.email}
        </a>
      </CardContent>
    </Card>
  );
}
