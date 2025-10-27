import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea"; 
import { toast } from "sonner";
import { db } from "@/lib/firebase";
import { addDoc, collection } from "firebase/firestore";

// Define the shape of the form data for better type safety
interface PatientFormData {
  name: string;
  age: string;
  gender: string;
  date: string;
  contactNumber: string; 
  address: string;        
  familyHistory: string;  
  medicalConditions: string; 
  currentMedications: string;  
}

const Patient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<PatientFormData>({
    name: "",
    age: "",
    gender: "",
    date: "",
    // Initialize all new fields here
    contactNumber: "",
    address: "",
    familyHistory: "",
    medicalConditions: "",
    currentMedications: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (field: keyof PatientFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate only essential required fields before saving
    if (!formData.name || !formData.age || !formData.gender || !formData.date || !formData.contactNumber) {
      toast.error("Please fill in all essential fields (Name, Age, Gender, Date, Contact)");
      return;
    }

    setIsLoading(true);

    try {
      // Save patient data to Firestore
      await addDoc(collection(db, "patients"), formData);
      toast.success("Patient details saved to database! Proceeding to upload.");
      navigate("/upload");
    } catch (error) {
      console.error("Error saving patient data:", error);
      toast.error("Failed to save patient details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = "bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary transition-all duration-300";
  const labelClass = "text-foreground";

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <Navbar />
      
      <div className="container mx-auto px-6 py-12 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <Card className="card-medical border-border/50 shadow-2xl">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-primary">Add Patient Details</CardTitle>
              <CardDescription className="text-muted-foreground">
                Enter comprehensive patient information to begin AI diagnosis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. NAME FIELD (Original) */}
                <div className="space-y-2">
                  <Label htmlFor="name" className={labelClass}>Patient Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter patient's full name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* 2. AGE FIELD (Original) */}
                <div className="space-y-2">
                  <Label htmlFor="age" className={labelClass}>Age</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="Enter patient's age"
                    value={formData.age}
                    onChange={(e) => handleChange('age', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* 3. GENDER FIELD (Original) */}
                <div className="space-y-2">
                  <Label htmlFor="gender" className={labelClass}>Gender</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value) => handleChange('gender', value)}
                    disabled={isLoading}
                  >
                    <SelectTrigger className={`${inputClass} hover:bg-background/50`}>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* 4. CONTACT NUMBER FIELD (NEW) */}
                <div className="space-y-2">
                  <Label htmlFor="contactNumber" className={labelClass}>Contact Number</Label>
                  <Input
                    id="contactNumber"
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    value={formData.contactNumber}
                    onChange={(e) => handleChange('contactNumber', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* 5. ADDRESS FIELD (NEW) */}
                <div className="space-y-2">
                  <Label htmlFor="address" className={labelClass}>Address</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter full street address, city, and state"
                    value={formData.address}
                    onChange={(e) => handleChange('address', e.target.value)}
                    className={inputClass}
                    rows={3} // Adjust rows for multi-line input
                    disabled={isLoading}
                  />
                </div>
                
                {/* 6. EXAMINATION DATE FIELD (Original) */}
                <div className="space-y-2">
                  <Label htmlFor="date" className={labelClass}>Examination Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* 7. FAMILY HISTORY FIELD (NEW - Clinical) */}
                <div className="space-y-2">
                  <Label htmlFor="familyHistory" className={labelClass}>Family History of Glaucoma</Label>
                  <Select
                    value={formData.familyHistory}
                    onValueChange={(value) => handleChange('familyHistory', value)}
                    disabled={isLoading}
                  >
                    <SelectTrigger className={`${inputClass} hover:bg-background/50`}>
                      <SelectValue placeholder="Select history status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes (High Risk)</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                      <SelectItem value="unknown">Unknown</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* 8. EXISTING MEDICAL CONDITIONS (NEW - Clinical) */}
                <div className="space-y-2">
                  <Label htmlFor="medicalConditions" className={labelClass}>Existing Medical Conditions</Label>
                  <Input
                    id="medicalConditions"
                    type="text"
                    placeholder="e.g., Diabetes, Hypertension, CVD"
                    value={formData.medicalConditions}
                    onChange={(e) => handleChange('medicalConditions', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* 9. CURRENT MEDICATIONS (NEW - Clinical) */}
                <div className="space-y-2">
                  <Label htmlFor="currentMedications" className={labelClass}>Current Medications</Label>
                  <Input
                    id="currentMedications"
                    type="text"
                    placeholder="List current medications (e.g., Steroids, Beta-blockers)"
                    value={formData.currentMedications}
                    onChange={(e) => handleChange('currentMedications', e.target.value)}
                    className={inputClass}
                    disabled={isLoading}
                  />
                </div>

                {/* Form Buttons */}
                <div className="flex gap-4 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => navigate("/dashboard")}
                    className="flex-1 border-border text-foreground hover:bg-secondary transition-all duration-300"
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 glow-effect bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold"
                  >
                    {isLoading ? "Saving..." : "Next (Upload Image)"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Patient;
