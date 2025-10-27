import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload as UploadIcon } from "lucide-react";
import { toast } from "sonner";

export default function Upload() {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedFile) {
      toast.error("Please select an image file");
      return;
    }

    // Check file type
    if (!selectedFile.type.startsWith("image/")) {
      toast.error("Please select a valid image file");
      return;
    }

    setIsUploading(true);

    try {
      // TODO: Implement actual image upload to Firebase Storage
      // For now, simulate a successful upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success("Image uploaded successfully! Processing...");
      navigate("/result");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleGoBack = () => {
    navigate("/patient");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <Navbar />
      
      <div className="container mx-auto px-6 py-12 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <Card className="card-medical border-border/50 shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <UploadIcon className="h-16 w-16 text-primary" />
              </div>
              <CardTitle className="text-3xl font-bold text-primary">Upload Image</CardTitle>
              <CardDescription className="text-muted-foreground">
                Upload a fundus image for glaucoma detection analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpload} className="space-y-6">
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-all duration-300">
                    <UploadIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        disabled={isUploading}
                      />
                      <span className="text-primary hover:underline">
                        Click to select an image
                      </span>
                      <span className="block mt-2 text-muted-foreground">
                        or drag and drop
                      </span>
                    </label>
                    {selectedFile && (
                      <p className="mt-4 text-sm text-foreground">
                        Selected: {selectedFile.name}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleGoBack}
                    disabled={isUploading}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={!selectedFile || isUploading}
                    className="flex-1 glow-effect bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-semibold"
                  >
                    {isUploading ? "Uploading..." : "Upload & Analyze"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}