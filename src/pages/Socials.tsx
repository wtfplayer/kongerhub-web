import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { MessageCircle, User, Github } from "lucide-react";

const Socials = () => {
  const socials = [
    {
      name: "Discord",
      url: "https://discord.gg/ARVgx494Wk",
      description: "Join our Discord community",
      icon: MessageCircle,
    },
    {
      name: "Owner",
      url: "https://discord.com/users/938124385817092096",
      description: "The owners discord profile",
      icon: User,
    },
    {
      name: "GitHub",
      url: "https://github.com/wtfplayer",
      description: "Check out our GitHub",
      icon: Github,
    },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background">
      <StarField />
      <Navigation />
      
      <div className="relative z-10 px-4 py-24">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">Connect With Us</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 tracking-tight">
              Our Socials
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Join our community and stay connected across all platforms
            </p>
          </div>

          {/* Socials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {socials.map((social) => (
              <div key={social.name} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 to-white/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>
                <div className="relative bg-card/50 backdrop-blur-xl rounded-2xl border border-white/10 p-8 h-full flex flex-col items-center text-center transition-all duration-300 group-hover:border-white/20 group-hover:shadow-2xl group-hover:-translate-y-1">
                  {/* Icon */}
                  <div className="mb-6 p-6 bg-gradient-to-br from-white/10 to-white/5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <social.icon className="h-12 w-12 text-foreground" strokeWidth={1.5} />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-display font-bold text-foreground mb-3 tracking-tight">
                    {social.name}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground mb-6 flex-grow leading-relaxed">
                    {social.description}
                  </p>
                  
                  {/* Button */}
                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-white/90 text-primary-foreground shadow-lg transition-all duration-300 hover:shadow-xl font-semibold"
                  >
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Socials;
