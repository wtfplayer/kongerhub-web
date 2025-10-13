import StarField from "@/components/StarField";
import Navigation from "@/components/Navigation";
import { Star, Quote } from "lucide-react";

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
      
      <div className="relative z-10 px-4 py-24">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-20">
            <div className="inline-block mb-4">
              <span className="text-sm font-semibold tracking-widest text-muted-foreground uppercase">Testimonials</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 tracking-tight">
              Reviews
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              See what our users are saying about KongerHub
            </p>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="group relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-white/5 to-white/10 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>
                <div className="relative bg-card/50 backdrop-blur-xl rounded-2xl border border-white/10 p-8 h-full flex flex-col transition-all duration-300 group-hover:border-white/20 group-hover:shadow-2xl group-hover:-translate-y-1">
                  {/* Quote Icon */}
                  <div className="mb-6">
                    <Quote className="h-8 w-8 text-white/20" />
                  </div>
                  
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-foreground text-foreground"
                      />
                    ))}
                  </div>
                  
                  {/* Review Content */}
                  <p className="text-foreground/90 text-lg mb-6 flex-grow leading-relaxed">
                    "{review.content}"
                  </p>
                  
                  {/* Author */}
                  <div className="pt-4 border-t border-white/10">
                    <p className="font-display font-semibold text-foreground text-lg">
                      {review.author}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
