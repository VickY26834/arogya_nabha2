import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Loader2, Heart, Stethoscope, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-medical.jpg";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
    role: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const user = await login(
        formData.identifier,
        formData.password,
        formData.role
      );

      if (user) {
        toast({
          title: "Login Successful",
          description: `Welcome to Arogya Nabha, ${user.name}!`,
        });

        // Redirect based on role
        switch (user.role) {
          case "patient":
            navigate("/patient-dashboard");
            break;
          case "doctor":
            navigate("/doctor-dashboard");
            break;
          case "pharmacy":
            navigate("/pharmacy-dashboard");
            break;
          case "admin":
            navigate("/admin-dashboard");
            break;
          default:
            navigate("/");
        }
      } else {
        setError(
          "Invalid credentials. Please check your details and try again."
        );
      }
    } catch (err) {
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const demoCredentials = {
    patient: { identifier: "NABHA-1234-5678", password: "patient123" },
    doctor: { identifier: "dr.amit@arogyanbha.com", password: "doctor123" },
    pharmacy: { identifier: "ram@pharmacy.com", password: "pharmacy123" },
    admin: { identifier: "admin@arogyanbha.com", password: "admin123" },
  };

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4 relative overflow-hidden">
      <LanguageSwitcher />
      {/* Background Elements */}
      <div className="absolute inset-0 bg-black/10"></div>
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>

      {/* Floating Medical Icons */}
      <div className="absolute top-20 left-10 text-white/20 floating-animation">
        <Heart size={48} />
      </div>
      <div
        className="absolute bottom-20 right-10 text-white/20 floating-animation"
        style={{ animationDelay: "2s" }}
      >
        <Stethoscope size={48} />
      </div>
      <div
        className="absolute top-1/2 left-20 text-white/20 floating-animation"
        style={{ animationDelay: "4s" }}
      >
        <Shield size={48} />
      </div>

      {/* Main Login Card */}
      <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-strong border-0 relative z-10">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <Heart className="h-8 w-8 text-primary" />
            <CardTitle className="text-3xl font-bold gradient-text">
              {t("arogya_nabha")}
            </CardTitle>
          </div>
          <CardDescription className="text-lg">
            {t("integrated_rural_health_platform")}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">{t("select_role")}</Label>
              <Select
                value={formData.role}
                onValueChange={(value) => {
                  setFormData({
                    ...formData,
                    role: value,
                    identifier: "",
                    password: "",
                  });
                  setError("");
                }}
              >
                <SelectTrigger className="input-medical">
                  <SelectValue placeholder={t("choose_your_role")} />
                </SelectTrigger>
                <SelectContent className="bg-white">
                  <SelectItem value="patient">{t("patient")}</SelectItem>
                  <SelectItem value="doctor">{t("doctor")}</SelectItem>
                  <SelectItem value="pharmacy">{t("pharmacy")}</SelectItem>
                  <SelectItem value="admin">{t("admin")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {formData.role && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="identifier">
                    {formData.role === "patient" ? "ABHA ID" : "Email"}
                  </Label>
                  <Input
                    id="identifier"
                    type={formData.role === "patient" ? "text" : "email"}
                    placeholder={
                      formData.role === "patient"
                        ? "Enter your ABHA ID (e.g., NABHA-1234-5678)"
                        : "Enter your email address"
                    }
                    value={formData.identifier}
                    onChange={(e) =>
                      setFormData({ ...formData, identifier: e.target.value })
                    }
                    className="input-medical"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="input-medical"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="btn-medical-primary w-full"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>

                {formData.role === "patient" && (
                  <div className="text-center space-y-2">
                    <p className="text-sm text-muted-foreground">
                      Don't have an ABHA ID?
                    </p>
                    <Button variant="outline" asChild className="w-full">
                      <a
                        href="https://abha.abdm.gov.in/abha/v3/register"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Create New ABHA ID (Official Site)
                      </a>
                    </Button>
                  </div>
                )}
              </>
            )}
          </form>

          {/* Demo Credentials */}
          {formData.role && (
            <div className="mt-6 p-4 bg-muted rounded-xl">
              <h4 className="font-semibold text-sm text-muted-foreground mb-2">
                Demo Credentials for {formData.role}:
              </h4>
              <div className="space-y-1 text-sm">
                <p>
                  <strong>
                    {formData.role === "patient" ? "ABHA ID:" : "Email:"}
                  </strong>{" "}
                  {
                    demoCredentials[
                      formData.role as keyof typeof demoCredentials
                    ]?.identifier
                  }
                </p>
                <p>
                  <strong>Password:</strong>{" "}
                  {
                    demoCredentials[
                      formData.role as keyof typeof demoCredentials
                    ]?.password
                  }
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-full"
                onClick={() => {
                  const creds =
                    demoCredentials[
                      formData.role as keyof typeof demoCredentials
                    ];
                  setFormData({
                    ...formData,
                    identifier: creds.identifier,
                    password: creds.password,
                  });
                }}
              >
                Use Demo Credentials
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
