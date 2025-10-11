import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Copy, Check } from "lucide-react";
import { toast } from "sonner";

const ScriptDisplay = () => {
  const [copied, setCopied] = useState(false);
  const scriptCode = 'loadstring(game:GetObjects("rbxassetid://14713089094")[1].Source)()';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptCode);
      setCopied(true);
      toast.success("Script copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Failed to copy script");
    }
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
      <div className="mb-8 animate-float">
        <h1 className="text-6xl md:text-8xl font-bold text-foreground animate-glow">
          KongerHub
        </h1>
      </div>

      <div className="w-full max-w-2xl space-y-6">
        <div className="relative group">
          <div className="absolute -inset-1 bg-white/20 rounded-xl opacity-50 blur-lg group-hover:opacity-75 transition duration-500 animate-glow"></div>
          <div className="relative bg-card rounded-xl border border-white/30 p-6 backdrop-blur-sm">
            <div className="font-mono text-sm md:text-base text-foreground break-all select-all">
              {scriptCode}
            </div>
          </div>
        </div>

        <Button
          onClick={handleCopy}
          className="w-full h-14 text-lg font-semibold bg-primary hover:bg-white/90 text-primary-foreground shadow-lg shadow-white/20 hover:shadow-white/30 transition-all duration-300"
        >
          {copied ? (
            <>
              <Check className="mr-2 h-5 w-5" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="mr-2 h-5 w-5" />
              Copy Script
            </>
          )}
        </Button>
      </div>

      <div className="mt-12 text-muted-foreground text-sm">
        <p className="animate-twinkle">Paste this script into your executor</p>
      </div>
    </div>
  );
};

export default ScriptDisplay;
