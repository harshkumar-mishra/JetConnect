import { Card, CardContent } from "@/components/ui/card";

interface DestinationCardProps {
  image: string;
  city: string;
  country: string;
  price: string;
}

export const DestinationCard = ({ image, city, country, price }: DestinationCardProps) => {
  return (
    <Card className="group overflow-hidden border-border hover:shadow-hover transition-all duration-300 cursor-pointer">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={`${city}, ${country}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-2xl font-bold mb-1">{city}</h3>
          <p className="text-sm text-white/90">{country}</p>
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground text-sm">From</span>
          <span className="text-2xl font-bold text-primary">{price}</span>
        </div>
      </CardContent>
    </Card>
  );
};
