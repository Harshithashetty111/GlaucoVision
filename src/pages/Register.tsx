import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "@/lib/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Activity } from "lucide-react";

interface RegisterFormData {
  doctorId: string;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormData>({
    doctorId: "",
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFirebaseReady, setIsFirebaseReady] = useState(false);

  // Check if Firebase is properly initialized
  useEffect(() => {
    try {
      if (auth && auth.app) {
        setIsFirebaseReady(true);
      } else {
        console.error("Firebase auth is not properly initialized");
        setError("Firebase authentication is not configured. Please contact support.");
        toast.error("Firebase is not properly configured");
      }
    } catch (err) {
      console.error("Firebase initialization error:", err);
      setError("Firebase authentication error. Please contact support.");
      toast.error("Firebase configuration error");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const { doctorId, name, email, password, confirmPassword } = formData;

    // Validation
    if (!doctorId || !name || !email || !password || !confirmPassword) {
      toast.error("Please fill in all fields");
      setIsLoading(false);
      return;
    }

    // Password match validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      toast.error("Passwords do not match");
      setIsLoading(false);
      return;
    }

    // Password length validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      toast.error("Password must be at least 6 characters");
      setIsLoading(false);
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      toast.error("Please enter a valid email address");
      setIsLoading(false);
      return;
    }

    try {
      // Create user with Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      // Store additional user data (doctorId, name) in local storage
      // Note: In production, you should also save this to Firestore
      localStorage.setItem("doctorId", doctorId);
      localStorage.setItem("doctorName", name);
      localStorage.setItem("userEmail", userCredential.user.email || email);
      
      toast.success("Registration successful! Redirecting to dashboard...");
      navigate("/dashboard");
    } catch (err: any) {
      console.error("Registration error:", err);
      
      // Handle specific Firebase auth errors
      let errorMessage = "Registration failed. Please try again.";
      
      if (err.code === "auth/email-already-in-use") {
        errorMessage = "This email is already registered. Please login instead.";
      } else if (err.code === "auth/invalid-email") {
        errorMessage = "Invalid email address.";
      } else if (err.code === "auth/weak-password") {
        errorMessage = "Password is too weak. Please use a stronger password.";
      } else if (err.code === "auth/network-request-failed") {
        errorMessage = "Network error. Please check your connection.";
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-card px-4 animate-fade-in">
      <Card className="w-full max-w-md card-medical border-border/50">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Activity className="h-16 w-16 text-primary animate-pulse" />
          </div>
          <CardTitle className="text-3xl font-bold text-foreground">Doctor Registration</CardTitle>
          <CardDescription className="text-muted-foreground">
            Create your account to access the system
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!isFirebaseReady && !error && (
            <Alert className="mb-4">
              <AlertDescription>
                Initializing authentication...
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="doctorId" className="text-foreground">Doctor ID</Label>
              <Input
                id="doctorId"
                type="text"
                placeholder="Enter your doctor ID"
                value={formData.doctorId}
                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                disabled={isLoading || !isFirebaseReady}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">Full Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                disabled={isLoading || !isFirebaseReady}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                disabled={isLoading || !isFirebaseReady}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Create a password (min 6 characters)"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                disabled={isLoading || !isFirebaseReady}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300"
                required
                minLength={6}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-foreground">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                disabled={isLoading || !isFirebaseReady}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || !isFirebaseReady}
              className="w-full glow-effect bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold py-6 text-lg"
            >
              {isLoading ? "Registering..." : "Register"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/login")}
                className="text-primary hover:underline font-medium"
              >
                Login here
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;
