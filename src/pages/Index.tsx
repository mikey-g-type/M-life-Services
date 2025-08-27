import Navigation from "@/components/Navigation";
import { ServiceCard } from "@/components/ui/service-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { Droplets, Fuel, Sparkles, Bug, MapPin, Clock, Star, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-services.jpg";

const Index = () => {
  const navigate = useNavigate();

  const services = [
    {
      icon: Droplets,
      title: "Water Delivery",
      description: "Fresh, clean water delivered to your doorstep within 30 minutes",
    },
    {
      icon: Fuel,
      title: "Gas Delivery",
      description: "Safe and reliable gas cylinder delivery for your home or business",
    },
    {
      icon: Sparkles,
      title: "House Cleaning",
      description: "Professional cleaning services for homes and offices",
    },
    {
      icon: Bug,
      title: "Fumigation",
      description: "Expert pest control and fumigation services for a healthy environment",
    },
  ];

  const recentOrders = [
    {
      service: "Water Delivery",
      location: "Westlands, Nairobi",
      time: "Delivered 15 min ago",
      rating: 5,
    },
    {
      service: "House Cleaning",
      location: "Karen, Nairobi",
      time: "Completed 1 hour ago",
      rating: 5,
    },
    {
      service: "Gas Delivery",
      location: "Kilimani, Nairobi",
      time: "Delivered 2 hours ago",
      rating: 4,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-hero overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src={heroImage} 
            alt="Local services" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
            Your Home, Our Care –
            <br />
            <span className="text-secondary-foreground">Every Drop, Every Flame, Every Shine</span>
          </h1>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Water, gas, cleaning, and fumigation services at your fingertips. 
            Connect with trusted local providers for quick, reliable service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => navigate("/order")}
              className="text-lg px-8 py-6"
            >
              Order Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg px-8 py-6 bg-white/10 border-white/30 text-primary-foreground hover:bg-white/20"
            >
              Become a Provider
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Professional services delivered by verified local providers in your area
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard
                key={index}
                icon={service.icon}
                title={service.title}
                description={service.description}
                onClick={() => navigate("/order")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">Simple steps to get the service you need</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Choose Service</h3>
              <p className="text-muted-foreground">Select the service you need from our available options</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-secondary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Matched</h3>
              <p className="text-muted-foreground">We connect you with the best available provider in your area</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-trust rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Service Delivered</h3>
              <p className="text-muted-foreground">Enjoy professional service delivered to your location</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Recent Service Activity</h2>
            <p className="text-xl text-muted-foreground">See what's happening in your area</p>
          </div>
          
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentOrders.map((order, index) => (
              <Card key={index} className="shadow-service hover:shadow-elegant transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold text-foreground">{order.service}</h4>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-warning text-warning mr-1" />
                      <span className="text-sm font-medium">{order.rating}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2" />
                      {order.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      {order.time}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their essential service needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="hero" 
              size="lg" 
              onClick={() => navigate("/order")}
              className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90"
            >
              Order Service Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="text-lg px-8 py-6 bg-white/10 border-white/30 text-primary-foreground hover:bg-white/20"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
