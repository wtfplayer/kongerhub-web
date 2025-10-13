import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const Socials = () => {
  const socials = [
    {
      name: "Discord",
      url: "https://discord.gg/ARVgx494Wk",
      description: "Join our Discord community.",
    },
    {
      name: "Owner",
      url: "https://discord.com/users/938124385817092096",
      description: "The owners discord profile.",
    },
    {
      name: "GitHub",
      url: "https://github.com/wtfplayer",
      description: "Check out our GitHub.",
    },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background">
      <StarField />
      <Navigation />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="mb-12 animate-float">
          <h1 className="text-5xl md:text-7xl font-display font-black text-foreground animate-glow tracking-wide">
            Our Socials
          </h1>
        </div>

        <div className="w-full max-w-xl space-y-6">
          {socials.map((social) => (
            <div key={social.name} className="relative group">
              <div className="absolute -inset-0.5 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
              <div className="relative bg-card/80 rounded-xl border border-white/20 p-6 backdrop-blur-md shadow-xl transition-transform duration-300 group-hover:scale-[1.02]">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {social.name}
                </h3>
                <p className="text-muted-foreground mb-4">{social.description}</p>
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-white/90 text-primary-foreground shadow-lg shadow-white/10 hover:shadow-white/20 transition-all duration-300"
                >
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center"
                  >
                    Visit {social.name}
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Socials;
