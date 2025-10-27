import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Upload, Activity } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [doctorName, setDoctorName] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("doctorName");
    if (!name) {
      navigate("/login");
    } else {
      setDoctorName(name);
    }
  }, [navigate]);

  const cards = [
    {
      title: "Add New Patient",
      description: "Register a new patient and begin diagnosis",
      icon: Users,
      action: () => navigate("/patient"),
      gradient: "from-primary to-primary-glow",
    },
    {
      title: "Upload Images",
      description: "Upload OCT images for analysis",
      icon: Upload,
      action: () => navigate("/upload"),
      gradient: "from-accent to-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <Navbar />
      
      <div className="container mx-auto px-6 py-12 animate-fade-in">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent">
            Welcome, Dr. {doctorName}
          </h1>
          <p className="text-xl text-muted-foreground">
            Advanced Glaucoma Detection Dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {cards.map((card, index) => (
            <Card 
              key={card.title}
              className="card-medical border-border/50 cursor-pointer group"
              onClick={card.action}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${card.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <card.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl text-foreground">{card.title}</CardTitle>
                <CardDescription className="text-muted-foreground text-base">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full glow-effect bg-gradient-to-r from-primary to-primary-glow text-primary-foreground"
                  onClick={card.action}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="card-medical border-border/50 max-w-2xl mx-auto">
            <CardHeader>
              <Activity className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
              <CardTitle className="text-2xl text-foreground">System Status</CardTitle>
              <CardDescription className="text-muted-foreground">
                All systems operational
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
