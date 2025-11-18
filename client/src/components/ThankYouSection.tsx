import { Card, CardContent } from "@/components/ui/card";
import { Gift, Sparkles } from "lucide-react";

export default function ThankYouSection() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Card className="border-2" data-testid="card-thankyou">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <Gift className="h-16 w-16 text-primary" data-testid="icon-gift" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Parabéns pela sua compra!
          </h1>
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="h-6 w-6 text-primary" />
            <h2 className="text-xl md:text-2xl font-semibold text-primary">
              Seu Kit está a caminho
            </h2>
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <p className="text-lg text-foreground leading-relaxed max-w-2xl mx-auto">
            Obrigado por confiar em nosso trabalho! Você fez uma excelente escolha. 
            Este Kit foi cuidadosamente preparado para transformar seus momentos de 
            aprendizado em experiências inesquecíveis. Aproveite cada atividade e 
            veja a alegria nos olhos das crianças!
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
