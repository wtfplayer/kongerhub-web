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
      
      <div className="relative z-10 px-4 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">What We Offer</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 tracking-tight">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Premium features designed for excellence and built to give you the competitive edge
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 to-white/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>
                <div className="relative bg-card/50 backdrop-blur-xl rounded-2xl border border-white/10 p-8 h-full transition-all duration-300 group-hover:border-white/20 group-hover:shadow-2xl group-hover:-translate-y-1">
                  <div className="mb-6 p-4 bg-gradient-to-br from-white/10 to-white/5 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-10 w-10 text-foreground" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-4 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
