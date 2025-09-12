import React from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Stethoscope,
  Users,
  Shield,
  ArrowRight,
  CheckCircle,
  Smartphone,
  Globe,
  Activity,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-medical.jpg";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const { t } = useLanguage();

  // If user is already logged in, redirect to their dashboard
  React.useEffect(() => {
    if (currentUser) {
      switch (currentUser.role) {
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
      }
    }
  }, [currentUser, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
            {/* Hero Content */}
            <div className="space-y-8 text-white">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 mb-4">
                  <Heart className="h-8 w-8 text-white" />
                  <span className="text-2xl font-bold">
                    {t("arogya_nabha")}
                  </span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  {t("integrated_rural_health_platform")
                    .split(" ")
                    .slice(0, 2)
                    .join(" ")}
                  <span className="block text-accent">
                    {t("integrated_rural_health_platform")
                      .split(" ")
                      .slice(2)
                      .join(" ")}
                  </span>
                </h1>
                <p className="text-xl text-white/90 max-w-xl">
                  {t("bridging_healthcare_gaps")}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/login">
                  <Button className="btn-medical-primary text-lg px-8 py-4 group">
                    {t("get_started")}
                    <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  className="text-lg px-8 py-4 border-white text-white bg-transparent hover:bg-white hover:text-primary"
                >
                  {t("learn_more")}
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">24/7</div>
                  <div className="text-sm text-white/80">
                    {t("available_24_7")}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">3+</div>
                  <div className="text-sm text-white/80">
                    {t("specialties")}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">100%</div>
                  <div className="text-sm text-white/80">{t("digital")}</div>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative">
              <div className="floating-animation">
                <img
                  src={heroImage}
                  alt="Healthcare technology"
                  className="rounded-xl shadow-strong w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text">
              {t("comprehensive_healthcare_solutions")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t("platform_provides_integrated")}
            </p>
          </div>

          <div className="grid lg:grid-cols-4 gap-8">
            {/* Patient Features */}
            <Card className="card-medical border-l-4 border-l-primary">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="h-6 w-6 text-primary" />
                  <Badge variant="secondary">{t("for_patients")}</Badge>
                </div>
                <CardTitle>{t("ai_powered_consultations_landing")}</CardTitle>
                <CardDescription>
                  {t("connect_with_doctors_instantly")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("abha_id_integration_landing")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("offline_health_records_landing")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("smart_medicine_finder_landing")}</span>
                </div>
              </CardContent>
            </Card>

            {/* Doctor Features */}
            <Card className="card-medical border-l-4 border-l-secondary">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Stethoscope className="h-6 w-6 text-secondary" />
                  <Badge variant="secondary">{t("for_doctors")}</Badge>
                </div>
                <CardTitle>{t("digital_consultation_hub")}</CardTitle>
                <CardDescription>
                  {t("manage_patient_consultations")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("patient_request_management")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("digital_prescriptions")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("abha_record_integration")}</span>
                </div>
              </CardContent>
            </Card>

            {/* Pharmacy Features */}
            <Card className="card-medical border-l-4 border-l-info">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="h-6 w-6 text-info" />
                  <Badge variant="secondary">{t("for_pharmacies")}</Badge>
                </div>
                <CardTitle>{t("smart_inventory")}</CardTitle>
                <CardDescription>
                  {t("real_time_stock_management")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("live_stock_updates")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("low_stock_alerts")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("network_integration")}</span>
                </div>
              </CardContent>
            </Card>

            {/* Admin Features */}
            <Card className="card-medical border-l-4 border-l-warning">
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="h-6 w-6 text-warning" />
                  <Badge variant="secondary">{t("for_administrators")}</Badge>
                </div>
                <CardTitle>{t("hospital_management")}</CardTitle>
                <CardDescription>
                  {t("comprehensive_oversight")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("doctor_management_landing")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("inventory_oversight")}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>{t("analytics_dashboard")}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 gradient-text">
              {t("built_for_rural_healthcare")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t("advanced_technology_designed")}
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="card-medical text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {t("offline_first_design")}
                </h3>
                <p className="text-muted-foreground">
                  {t("access_health_records")}
                </p>
              </CardContent>
            </Card>

            <Card className="card-medical text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {t("low_bandwidth_optimization")}
                </h3>
                <p className="text-muted-foreground">
                  {t("adaptive_consultation_modes")}
                </p>
              </CardContent>
            </Card>

            <Card className="card-medical text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-info/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-info" />
                </div>
                <h3 className="text-xl font-bold mb-2">
                  {t("abha_integration_landing")}
                </h3>
                <p className="text-muted-foreground">
                  {t("seamless_integration")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            {t("ready_to_transform")}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t("join_arogya_nabha")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-4">
                {t("get_started_today")}
              </Button>
            </Link>
            <Button
              variant="outline"
              className="border-white text-white bg-transparent hover:bg-white hover:text-primary text-lg px-8 py-4"
            >
              {t("view_demo_cta")}
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 lg:mb-0">
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold gradient-text">
                {t("arogya_nabha")}
              </span>
            </div>

            <div className="text-center lg:text-right">
              <p className="text-muted-foreground">
                {t("transforming_rural_healthcare")}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {t("built_with_love")}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
