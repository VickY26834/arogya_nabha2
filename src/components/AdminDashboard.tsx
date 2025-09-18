import React, { useState, useEffect } from "react";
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
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Users,
  Package,
  Activity,
  TrendingUp,
  UserCheck,
  UserX,
  Stethoscope,
  Pill,
  AlertTriangle,
  CheckCircle,
  LogOut,
  RefreshCw,
  Search,
  Heart,
  Calendar,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  mockDoctors,
  mockPharmacyStock,
  mockMedicines,
  mockConsultationRequests,
  mockPrescriptions,
  ConsultationRequest,
  STORAGE_KEYS,
  getFromStorage,
} from "@/data/mockData";

const AdminDashboard = () => {
  const { currentUser, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [searchTerm, setSearchTerm] = useState("");
  const [consultationRequests, setConsultationRequests] = useState<
    ConsultationRequest[]
  >([]);
  const [prescriptions, setPrescriptions] = useState<any[]>([]);

  useEffect(() => {
    if (isLoading) return;
    if (!currentUser || currentUser.role !== "admin") {
      navigate("/login");
      return;
    }
    loadDashboardData();
  }, [currentUser, isLoading, navigate]);

  const loadDashboardData = () => {
    // Load consultation requests
    const requests =
      getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) ||
      mockConsultationRequests;
    setConsultationRequests(requests);

    // Load prescriptions
    const presc =
      getFromStorage(STORAGE_KEYS.PRESCRIPTIONS) || mockPrescriptions;
    setPrescriptions(presc);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Calculate statistics
  const hospitalStock = mockPharmacyStock.filter(
    (stock) => stock.pharmacyId === "hosp1"
  );
  const totalMedicines = hospitalStock.length;
  const lowStockMedicines = hospitalStock.filter(
    (stock) => stock.quantity <= 10
  ).length;
  const outOfStockMedicines = hospitalStock.filter(
    (stock) => stock.quantity === 0
  ).length;

  const availableDoctors = mockDoctors.filter(
    (doctor) => doctor.isAvailable
  ).length;
  const totalDoctors = mockDoctors.length;

  const todayConsultations = consultationRequests.filter((req) => {
    const today = new Date().toISOString().split("T")[0];
    return req.timestamp.split("T")[0] === today;
  }).length;

  const completedConsultations = consultationRequests.filter(
    (req) => req.status === "completed"
  ).length;

  const filteredDoctors = mockDoctors.filter((doctor) => {
    if (!searchTerm) return true;
    return (
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const getMedicineDetails = (medicineId: string) => {
    return mockMedicines.find((med) => med.id === medicineId);
  };

  const getDoctorName = (doctorId?: string) => {
    if (!doctorId) return "Unassigned";
    const doctor = mockDoctors.find((doc) => doc.id === doctorId);
    return doctor ? doctor.name : "Unknown Doctor";
  };

  const toggleDoctorAvailability = (doctorId: string) => {
    // Find the doctor in mockDoctors and toggle availability
    const doctorIndex = mockDoctors.findIndex((doc) => doc.id === doctorId);
    if (doctorIndex !== -1) {
      mockDoctors[doctorIndex].isAvailable =
        !mockDoctors[doctorIndex].isAvailable;

      // Show toast notification
      toast({
        title: t("doctor_status_updated"),
        description: `${mockDoctors[doctorIndex].name} ${t("is_now")} ${
          mockDoctors[doctorIndex].isAvailable
            ? t("available")
            : "Not available"
        }`,
      });

      // Force re-render by updating state
      setSearchTerm(searchTerm + " ");
      setTimeout(() => setSearchTerm(searchTerm), 0);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />
      {/* Header */}
      <header className="bg-card border-b shadow-soft">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Heart className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                {t("arogya_nabha")}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t("hospital_administration")}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span>{currentUser?.name}</span>
            </Badge>
            <Badge variant="secondary">Administrator</Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>{t("logout")}</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("available_doctors")}
                  </p>
                  <p className="text-2xl font-bold">
                    {availableDoctors}/{totalDoctors}
                  </p>
                </div>
                <UserCheck className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("todays_consultations")}
                  </p>
                  <p className="text-2xl font-bold">{todayConsultations}</p>
                </div>
                <Activity className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("hospital_medicines")}
                  </p>
                  <p className="text-2xl font-bold">{totalMedicines}</p>
                </div>
                <Package className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t("stock_alerts")}
                  </p>
                  <p className="text-2xl font-bold text-warning">
                    {lowStockMedicines + outOfStockMedicines}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger
              value="overview"
              className="flex items-center space-x-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>{t("overview_tab")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="doctors"
              className="flex items-center space-x-2"
            >
              <Stethoscope className="h-4 w-4" />
              <span>{t("doctors_tab")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="inventory"
              className="flex items-center space-x-2"
            >
              <Package className="h-4 w-4" />
              <span>{t("inventory_tab_admin")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="reports"
              className="flex items-center space-x-2"
            >
              <Activity className="h-4 w-4" />
              <span>{t("reports_tab")}</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid gap-6">
              {/* Recent Activity */}
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span>{t("recent_activity")}</span>
                  </CardTitle>
                  <CardDescription>{t("latest_consultations")}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  {consultationRequests.slice(0, 5).map((request) => (
                    <div
                      key={request.id}
                      className="flex justify-between items-center p-4 border rounded-lg"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-medium">{request.patientName}</h4>
                          <span className="text-sm text-muted-foreground">
                            •
                          </span>
                          <span className="text-sm font-medium text-primary">
                            {getDoctorName(request.doctorId)}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {request.symptoms.substring(0, 50)}...
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          <span>
                            {new Date(request.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <Badge
                        className={
                          request.status === "completed"
                            ? "status-available"
                            : request.status === "accepted"
                            ? "bg-info text-info-foreground"
                            : request.status === "pending"
                            ? "status-busy"
                            : "status-offline"
                        }
                      >
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle>{t("quick_actions")}</CardTitle>
                  <CardDescription>
                    {t("commonly_performed_tasks")}
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button
                    variant="outline"
                    className="h-20 flex-col space-y-2"
                    onClick={() =>
                      toast({
                        title: "Feature Coming Soon",
                        description:
                          "This feature will be available in the next update",
                      })
                    }
                  >
                    <Users className="h-6 w-6" />
                    <span className="text-sm">{t("add_doctor")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col space-y-2"
                    onClick={() =>
                      toast({
                        title: "Feature Coming Soon",
                        description:
                          "This feature will be available in the next update",
                      })
                    }
                  >
                    <Package className="h-6 w-6" />
                    <span className="text-sm">{t("update_stock")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col space-y-2"
                    onClick={() =>
                      toast({
                        title: "Feature Coming Soon",
                        description:
                          "This feature will be available in the next update",
                      })
                    }
                  >
                    <Calendar className="h-6 w-6" />
                    <span className="text-sm">{t("schedule")}</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="h-20 flex-col space-y-2"
                    onClick={loadDashboardData}
                  >
                    <RefreshCw className="h-6 w-6" />
                    <span className="text-sm">{t("refresh_button")}</span>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Doctors Tab */}
          <TabsContent value="doctors" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  <span>{t("doctor_management")}</span>
                </CardTitle>
                <CardDescription>{t("monitor_availability")}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder={t("search_doctors")}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 input-medical"
                    />
                  </div>
                </div>

                <div className="grid gap-4">
                  {filteredDoctors.map((doctor) => (
                    <Card
                      key={doctor.id}
                      className="border-l-4 border-l-primary"
                    >
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-semibold">{doctor.name}</h4>
                              <Badge variant="outline">
                                {doctor.specialization}
                              </Badge>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                              <span>
                                💼 {doctor.experience} {t("years_experience")}
                              </span>
                              <span>
                                ⭐ {doctor.rating} {t("rating")}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col items-end space-y-2">
                            <Button
                              onClick={() =>
                                toggleDoctorAvailability(doctor.id)
                              }
                              className={
                                doctor.isAvailable
                                  ? "status-available hover:opacity-80"
                                  : "status-busy hover:opacity-80"
                              }
                              size="sm"
                            >
                              {doctor.isAvailable
                                ? t("available")
                                : "Not available"}
                            </Button>
                            <div className="flex space-x-2">
                              <Button variant="outline" size="sm">
                                {t("view_profile")}
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-primary" />
                  <span>Hospital Pharmacy Inventory</span>
                </CardTitle>
                <CardDescription>
                  Monitor medicine stock levels at the hospital pharmacy
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Stock Alerts */}
                {(lowStockMedicines > 0 || outOfStockMedicines > 0) && (
                  <div className="space-y-4">
                    {outOfStockMedicines > 0 && (
                      <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                        <div className="flex items-center space-x-2 text-destructive mb-2">
                          <AlertTriangle className="h-4 w-4" />
                          <span className="font-semibold">
                            Critical: {outOfStockMedicines} medicines out of
                            stock
                          </span>
                        </div>
                      </div>
                    )}
                    {lowStockMedicines > 0 && (
                      <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                        <div className="flex items-center space-x-2 text-warning mb-2">
                          <AlertTriangle className="h-4 w-4" />
                          <span className="font-semibold">
                            Warning: {lowStockMedicines} medicines low in stock
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Stock List */}
                <div className="space-y-4">
                  {hospitalStock.map((stock) => {
                    const medicine = getMedicineDetails(stock.medicineId);
                    if (!medicine) return null;

                    return (
                      <Card
                        key={stock.medicineId}
                        className="border-l-4 border-l-info"
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="space-y-1">
                              <h4 className="font-semibold">{medicine.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {medicine.salt} • {medicine.manufacturer} • ₹
                                {medicine.price}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                Last updated: {stock.lastUpdated}
                              </p>
                            </div>

                            <div className="text-right space-y-2">
                              <Badge
                                className={
                                  stock.quantity === 0
                                    ? "bg-destructive text-destructive-foreground"
                                    : stock.quantity <= 10
                                    ? "bg-warning text-warning-foreground"
                                    : "status-available"
                                }
                              >
                                {stock.quantity} units
                              </Badge>
                              <div className="text-xs text-muted-foreground">
                                {stock.quantity === 0
                                  ? "Out of stock"
                                  : stock.quantity <= 10
                                  ? "Low stock"
                                  : "In stock"}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid gap-6">
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span>Consultation Reports</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-info/10 rounded-lg">
                      <h4 className="text-2xl font-bold text-info">
                        {consultationRequests.length}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Total Requests
                      </p>
                    </div>
                    <div className="text-center p-4 bg-success/10 rounded-lg">
                      <h4 className="text-2xl font-bold text-success">
                        {completedConsultations}
                      </h4>
                      <p className="text-sm text-muted-foreground">Completed</p>
                    </div>
                    <div className="text-center p-4 bg-warning/10 rounded-lg">
                      <h4 className="text-2xl font-bold text-warning">
                        {
                          consultationRequests.filter(
                            (req) => req.status === "pending"
                          ).length
                        }
                      </h4>
                      <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="card-medical">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>System Health</span>
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="font-medium">Doctor Availability</span>
                      <Badge className="status-available">
                        {Math.round((availableDoctors / totalDoctors) * 100)}%
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <span className="font-medium">Stock Health</span>
                      <Badge
                        className={
                          totalMedicines -
                            lowStockMedicines -
                            outOfStockMedicines >
                          totalMedicines * 0.8
                            ? "status-available"
                            : "status-busy"
                        }
                      >
                        {Math.round(
                          ((totalMedicines -
                            lowStockMedicines -
                            outOfStockMedicines) /
                            totalMedicines) *
                            100
                        )}
                        %
                      </Badge>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-success/10 border border-success/20 rounded-lg">
                    <div className="flex items-center space-x-2 text-success">
                      <CheckCircle className="h-4 w-4" />
                      <span className="font-semibold">
                        System Status: Operational
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      All systems are functioning normally.{" "}
                      {prescriptions.length} prescriptions issued today.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
