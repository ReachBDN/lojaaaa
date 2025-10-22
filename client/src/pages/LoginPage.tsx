import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

interface LoginPageProps {
  onLoginSuccess: () => void;
}

export default function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isRegisterMode) {
        await register(username, password);
        toast({
          title: "Conta criada!",
          description: "Você foi autenticado com sucesso.",
        });
      } else {
        await login(username, password);
        toast({
          title: "Login realizado!",
          description: "Bem-vindo ao painel administrativo.",
        });
      }
      onLoginSuccess();
    } catch (error: any) {
      toast({
        title: "Erro",
        description: error.message || "Credenciais inválidas. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4">
      <Card className="w-full max-w-md p-8 overflow-visible">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold font-serif text-primary mb-2" data-testid="text-login-title">
            Empório Baby Kids
          </h1>
          <p className="text-muted-foreground" data-testid="text-login-subtitle">
            {isRegisterMode ? "Criar conta de administrador" : "Painel Administrativo"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Usuário</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Digite seu usuário"
              data-testid="input-username"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Digite sua senha"
              data-testid="input-password"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
            data-testid="button-submit"
          >
            {isLoading
              ? "Carregando..."
              : isRegisterMode
              ? "Criar Conta"
              : "Entrar"}
          </Button>

          <Button
            type="button"
            variant="ghost"
            className="w-full"
            onClick={() => setIsRegisterMode(!isRegisterMode)}
            data-testid="button-toggle-mode"
          >
            {isRegisterMode
              ? "Já tem uma conta? Faça login"
              : "Primeira vez? Criar conta"}
          </Button>
        </form>
      </Card>
    </div>
  );
}
