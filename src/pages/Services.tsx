import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { Shield, Zap, Clock, Lock, Gauge, Award } from "lucide-react";

const Services = () => {
  const features = [
    {
      icon: Shield,
      title: "Undetected",
      description: "Advanced anti-detection technology keeps you safe while using our script.",
    },
    {
      icon: Clock,
      title: "24/7 Up-Time",
      description: "Our services run continuously with maximum reliability and uptime.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance ensures instant execution with zero lag.",
    },
    {
      icon: Lock,
      title: "Secure",
      description: "Bank-level encryption protects your data and keeps your account safe.",
    },
    {
      icon: Gauge,
      title: "High Performance",
      description: "Built for speed and efficiency to give you the competitive edge.",
    },
    {
      icon: Award,
      title: "Premium Quality",
      description: "Professionally developed with regular updates and improvements.",
    },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background">
      <StarField />
      <Navigation />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="mb-16 animate-float">
          <h1 className="text-5xl md:text-7xl font-display font-black text-foreground animate-glow text-center tracking-wide">
            Our Services
          </h1>
          <p className="text-muted-foreground text-center mt-4 text-lg">
            Premium features designed for excellence
          </p>
        </div>

        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute -inset-0.5 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
              <div className="relative bg-card rounded-xl border border-white/20 p-8 backdrop-blur-sm h-full transition-transform duration-300 group-hover:scale-105">
                <div className="mb-4 p-3 bg-white/5 rounded-lg w-fit">
                  <feature.icon className="h-8 w-8 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
