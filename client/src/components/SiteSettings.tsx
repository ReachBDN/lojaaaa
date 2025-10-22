import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { getAuthHeaders } from "@/lib/auth";
import { Loader2, Upload } from "lucide-react";

interface Settings {
  storeName: string;
  logoUrl?: string;
  primaryColor: string;
  whatsappNumber?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
}

export default function SiteSettings() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<Settings>({
    storeName: "Empório Baby Kids",
    primaryColor: "330 85% 65%",
    heroTitle: "Empório Baby Kids: Estilo e Amor",
    heroSubtitle: "Nova Coleção",
    heroDescription: "🎀 Referência em moda infantil de 0 a 16 anos",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);

  const { data: settings } = useQuery<Settings>({
    queryKey: ["/api/settings"],
  });

  useEffect(() => {
    if (settings) {
      setFormData(settings);
      if (settings.logoUrl) {
        setLogoPreview(settings.logoUrl);
      }
    }
  }, [settings]);

  const saveMutation = useMutation({
    mutationFn: async (data: Settings) => {
      let logoUrl = data.logoUrl;

      if (logoFile) {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('image', logoFile);

        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          headers: getAuthHeaders(),
          body: formData,
        });

        if (!uploadRes.ok) {
          throw new Error('Logo upload failed');
        }

        const uploadData = await uploadRes.json();
        logoUrl = uploadData.imageUrl;
        setIsUploading(false);
      }

      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ ...data, logoUrl }),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to save settings');
      }

      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/settings'] });
      toast({
        title: "Configurações atualizadas!",
        description: "Recarregue a página para ver as mudanças.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setLogoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate(formData);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold font-serif" data-testid="text-settings-title">
          Personalização do Site
        </h2>
        <p className="text-muted-foreground">
          Configure as cores, logo e informações da loja
        </p>
      </div>

      <Card className="p-6 overflow-visible">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="storeName">Nome da Loja</Label>
            <Input
              id="storeName"
              value={formData.storeName}
              onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
              data-testid="input-store-name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="whatsappNumber">Número WhatsApp (com código do país)</Label>
            <Input
              id="whatsappNumber"
              value={formData.whatsappNumber || ""}
              onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
              placeholder="5511999999999"
              data-testid="input-whatsapp"
            />
            <p className="text-xs text-muted-foreground">
              Exemplo: 5511999999999 (55 = Brasil, 11 = DDD, número)
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="primaryColor">Cor Principal (HSL)</Label>
            <Input
              id="primaryColor"
              value={formData.primaryColor}
              onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
              placeholder="330 85% 65%"
              data-testid="input-primary-color"
            />
            <p className="text-xs text-muted-foreground">
              Formato: H S% L% (ex: 330 85% 65% para rosa)
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="logo">Logo da Loja</Label>
            <Input
              id="logo"
              type="file"
              accept="image/*"
              onChange={handleLogoChange}
              data-testid="input-logo"
            />
            {logoPreview && (
              <div className="mt-2">
                <img
                  src={logoPreview}
                  alt="Logo Preview"
                  className="h-16 object-contain"
                  data-testid="img-logo-preview"
                />
              </div>
            )}
          </div>

          <div className="border-t pt-6">
            <h3 className="font-semibold mb-4">Seção Hero (Página Inicial)</h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="heroSubtitle">Subtítulo</Label>
                <Input
                  id="heroSubtitle"
                  value={formData.heroSubtitle}
                  onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
                  data-testid="input-hero-subtitle"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroTitle">Título Principal</Label>
                <Input
                  id="heroTitle"
                  value={formData.heroTitle}
                  onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })}
                  data-testid="input-hero-title"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="heroDescription">Descrição</Label>
                <Textarea
                  id="heroDescription"
                  value={formData.heroDescription}
                  onChange={(e) => setFormData({ ...formData, heroDescription: e.target.value })}
                  rows={2}
                  data-testid="textarea-hero-description"
                />
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full"
            disabled={saveMutation.isPending || isUploading}
            data-testid="button-save-settings"
          >
            {saveMutation.isPending || isUploading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isUploading ? "Enviando logo..." : "Salvando..."}
              </>
            ) : (
              "Salvar Configurações"
            )}
          </Button>
        </form>
      </Card>
    </div>
  );
}
