import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick?: () => void;
  className?: string;
}
export function ServiceCard({
  icon: Icon,
  title,
  description,
  onClick,
  className
}: ServiceCardProps) {
  return <Card className={cn("group cursor-pointer transition-all duration-300 hover:shadow-service hover:-translate-y-1 bg-gradient-card border-accent", className)} onClick={onClick}>
      <CardContent className="p-6 text-center bg-cyan-300 rounded-sm">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full flex items-center justify-center transition-colors duration-300 bg-violet-500">
            <Icon className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>;
}