import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { Star } from "lucide-react";

const Reviews = () => {
  const reviews = [
    {
      author: "shiey",
      content: "this script is very good got me an 122 streak in mvsd",
      rating: 5,
    },
    {
      author: "avlover",
      content: "fire script",
      rating: 5,
    },
    {
      author: "dingo",
      content: "this script is very useful",
      rating: 5,
    },
  ];

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background">
      <StarField />
      <Navigation />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-20">
        <div className="mb-12 animate-float">
          <h1 className="text-5xl md:text-7xl font-display font-black text-foreground animate-glow tracking-wide">
            Reviews
          </h1>
        </div>

        <div className="w-full max-w-2xl space-y-6">
          {reviews.map((review, index) => (
            <div key={index} className="relative group">
              <div className="absolute -inset-0.5 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>
              <div className="relative bg-card/80 rounded-xl border border-white/20 p-6 backdrop-blur-md shadow-xl transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {review.author}
                  </h3>
                  <div className="flex gap-1">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-primary text-primary"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-foreground/90 italic">"{review.content}"</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
