import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Me ajudou muito nas aulas do culto infantil!",
    name: "Ana Paula",
  },
  {
    id: 2,
    text: "Minhas crianças pedem todos os dias para fazer!",
    name: "Carlos Silva",
  },
  {
    id: 3,
    text: "Material de qualidade, muito didático e divertido!",
    name: "Maria Santos",
  },
];

export default function SocialProofSection() {
  return (
    <div className="bg-accent py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-accent-foreground mb-8">
          Quem já comprou está amando ❤️
        </h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} data-testid={`card-testimonial-${testimonial.id}`}>
              <CardContent className="p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>
                <p className="text-foreground italic mb-3 font-secondary">
                  "{testimonial.text}"
                </p>
                <p className="text-sm text-muted-foreground font-semibold">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
