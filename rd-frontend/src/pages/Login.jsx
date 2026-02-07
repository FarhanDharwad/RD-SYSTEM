import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { api } from "../api/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { useToast } from "../hooks/use-toast";
import { Landmark, Shield } from "lucide-react";

export default function Login() {
  const [aadhaar, setAadhaar] = useState("");
  const [mobile, setMobile] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (aadhaar.length !== 12) {
      toast({ variant: "destructive", title: "Invalid Aadhaar", description: "Aadhaar must be 12 digits" });
      return;
    }

    if (mobile.length !== 10) {
      toast({ variant: "destructive", title: "Invalid Mobile", description: "Mobile must be 10 digits" });
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.login({ aadhaar, mobile });

      if (response.success && response.user) {
        login(response.user);

        toast({ title: "Login Successful", description: `Welcome, ${response.user.fullName}` });

        response.user.role === "ADMIN"
          ? navigate("/admin")
          : navigate("/user");
      } else {
        toast({ variant: "destructive", title: "Login Failed", description: response.message || "Invalid credentials" });
      }
    } catch {
      toast({ variant: "destructive", title: "Error", description: "Something went wrong" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <Landmark className="mx-auto h-8 w-8" />
          <CardTitle>Welcome Back</CardTitle>
          <CardDescription>Enter your credentials</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Aadhaar</Label>
              <Input value={aadhaar} onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, "").slice(0, 12))} required />
            </div>
            <div>
              <Label>Mobile</Label>
              <Input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} required />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Login"}
            </Button>
          </form>

          <p className="mt-4 text-center text-sm">
            New user? <a href="/register" className="text-primary">Register</a>
          </p>

          {/* <div className="mt-4 text-sm text-muted-foreground">
            <Shield className="inline h-4 w-4" /> Demo:
            <div>Admin: 123456789012 / 9876543210</div>
            <div>User: 234567890123 / 9876543211</div>
          </div> */}
        </CardContent>
      </Card>
    </div>
  );
}
