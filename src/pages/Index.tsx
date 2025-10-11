import StarField from "@/components/StarField";
import ScriptDisplay from "@/components/ScriptDisplay";
import Navigation from "@/components/Navigation";

const Index = () => {
  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-background">
      <StarField />
      <Navigation />
      <ScriptDisplay />
    </div>
  );
};

export default Index;
