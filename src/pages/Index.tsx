import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Activity } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-card animate-fade-in">
      <div className="text-center space-y-8 px-4">
        <div className="flex justify-center mb-6">
          <Activity className="h-24 w-24 text-primary animate-glow" />
        </div>
        
        <h1 className="text-6xl font-bold bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent animate-fade-in">
          GlaucoVision
        </h1>
        
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Advanced Glaucoma Detection System
          <br />
          Empowering healthcare professionals with AI-powered diagnostics
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <Button
            onClick={() => navigate("/login")}
            size="lg"
            className="glow-effect bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold px-8 py-6 text-lg"
          >
            Doctor Login
          </Button>
          <Button
            onClick={() => navigate("/register")}
            variant="outline"
            size="lg"
            className="border-primary/50 text-primary hover:bg-primary/10 font-semibold px-8 py-6 text-lg transition-all duration-300"
          >
            Register New Doctor
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
