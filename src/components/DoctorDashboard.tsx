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
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  User,
  Clock,
  CheckCircle,
  X,
  FileText,
  Video,
  MessageCircle,
  Stethoscope,
  Heart,
  LogOut,
  Plus,
  Send,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  ConsultationRequest,
  Prescription,
  mockMedicines,
  mockDHPReports,
  DHPReport as DHPReportType,
  STORAGE_KEYS,
  saveToStorage,
  getFromStorage,
} from "@/data/mockData";
import DHPReport from "@/components/DHPReport";

const DoctorDashboard = () => {
  const { currentUser, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [consultationRequests, setConsultationRequests] = useState<
    ConsultationRequest[]
  >([]);
  const [activeConsultation, setActiveConsultation] =
    useState<ConsultationRequest | null>(null);
  const [prescriptionForm, setPrescriptionForm] = useState({
    diagnosis: "",
    medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
    advice: "",
  });
  const [isConsulting, setIsConsulting] = useState(false);
  const [patientDhpReport, setPatientDhpReport] =
    useState<DHPReportType | null>(null);
  const [showDhpReport, setShowDhpReport] = useState(false);

  useEffect(() => {
    if (isLoading) return;
    if (!currentUser || currentUser.role !== "doctor") {
      navigate("/login");
      return;
    }
    loadConsultationRequests();
  }, [currentUser, isLoading, navigate]);

  const loadConsultationRequests = () => {
    const requests = getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) || [];
    // Filter requests for this doctor or unassigned requests
    const doctorRequests = requests.filter(
      (req: ConsultationRequest) =>
        !req.doctorId || req.doctorId === currentUser?.id
    );
    setConsultationRequests(doctorRequests);
  };

  const loadPatientDhpReport = (patientAbhaId: string) => {
    // Load the single DHP report for the patient
    const patientReport = mockDHPReports.find(
      (report) => report.patientAbhaId === patientAbhaId
    );
    setPatientDhpReport(patientReport || null);
  };

  const handleAcceptRequest = (request: ConsultationRequest) => {
    const updatedRequest = {
      ...request,
      doctorId: currentUser?.id,
      status: "accepted" as const,
    };

    // Update in storage
    const allRequests =
      getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) || [];
    const updatedRequests = allRequests.map((req: ConsultationRequest) =>
      req.id === request.id ? updatedRequest : req
    );
    saveToStorage(STORAGE_KEYS.CONSULTATION_REQUESTS, updatedRequests);

    setActiveConsultation(updatedRequest);
    setIsConsulting(true);

    // Load patient's DHP report automatically
    loadPatientDhpReport(request.patientAbhaId);

    loadConsultationRequests();

    toast({
      title: "Consultation Accepted",
      description: `Starting consultation with ${request.patientName}`,
    });
  };

  const handleRejectRequest = (requestId: string) => {
    const allRequests =
      getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) || [];
    const updatedRequests = allRequests.map((req: ConsultationRequest) =>
      req.id === requestId ? { ...req, status: "rejected" as const } : req
    );
    saveToStorage(STORAGE_KEYS.CONSULTATION_REQUESTS, updatedRequests);

    loadConsultationRequests();

    toast({
      title: "Request Rejected",
      description: "The consultation request has been declined",
      variant: "destructive",
    });
  };

  const addMedicine = () => {
    setPrescriptionForm((prev) => ({
      ...prev,
      medicines: [
        ...prev.medicines,
        { name: "", dosage: "", frequency: "", duration: "" },
      ],
    }));
  };

  const updateMedicine = (index: number, field: string, value: string) => {
    const updatedMedicines = [...prescriptionForm.medicines];
    updatedMedicines[index] = { ...updatedMedicines[index], [field]: value };
    setPrescriptionForm((prev) => ({ ...prev, medicines: updatedMedicines }));
  };

  const removeMedicine = (index: number) => {
    setPrescriptionForm((prev) => ({
      ...prev,
      medicines: prev.medicines.filter((_, i) => i !== index),
    }));
  };

  const savePrescription = () => {
    if (!activeConsultation || !prescriptionForm.diagnosis) {
      toast({
        title: "Missing Information",
        description: "Please fill in the diagnosis and at least one medicine",
        variant: "destructive",
      });
      return;
    }

    const prescription: Prescription = {
      id: `presc_${Date.now()}`,
      patientAbhaId: activeConsultation.patientAbhaId,
      patientName: activeConsultation.patientName,
      doctorId: currentUser?.id || "",
      doctorName: currentUser?.name || "",
      date: new Date().toISOString().split("T")[0],
      medicines: prescriptionForm.medicines.filter((med) => med.name),
      advice: prescriptionForm.advice,
      diagnosis: prescriptionForm.diagnosis,
    };

    // Save to prescriptions
    const existingPrescriptions =
      getFromStorage(STORAGE_KEYS.PRESCRIPTIONS) || [];
    saveToStorage(STORAGE_KEYS.PRESCRIPTIONS, [
      ...existingPrescriptions,
      prescription,
    ]);

    // Update consultation status
    const allRequests =
      getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) || [];
    const updatedRequests = allRequests.map((req: ConsultationRequest) =>
      req.id === activeConsultation.id
        ? { ...req, status: "completed" as const }
        : req
    );
    saveToStorage(STORAGE_KEYS.CONSULTATION_REQUESTS, updatedRequests);

    toast({
      title: "Prescription Saved",
      description: "Prescription has been saved to patient's ABHA record",
    });

    // Reset form
    setPrescriptionForm({
      diagnosis: "",
      medicines: [{ name: "", dosage: "", frequency: "", duration: "" }],
      advice: "",
    });
    setActiveConsultation(null);
    setIsConsulting(false);
    loadConsultationRequests();
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const pendingRequests = consultationRequests.filter(
    (req) => req.status === "pending"
  );
  const acceptedRequests = consultationRequests.filter(
    (req) => req.status === "accepted" && req.doctorId === currentUser?.id
  );
  const completedRequests = consultationRequests.filter(
    (req) => req.status === "completed" && req.doctorId === currentUser?.id
  );

  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />
      {/* Header */}
      <header className="bg-card border-b shadow-soft">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Stethoscope className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold gradient-text">
                {t("arogya_nabha")}
              </h1>
              <p className="text-sm text-muted-foreground">
                {t("doctor_portal")}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>{currentUser?.name}</span>
            </Badge>
            <Badge variant="secondary">{currentUser?.specialization}</Badge>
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
        {isConsulting && activeConsultation ? (
          // Consultation Interface
          <Card className="card-medical">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {activeConsultation.consultationType === "video" ? (
                    <Video className="h-5 w-5 text-primary" />
                  ) : (
                    <MessageCircle className="h-5 w-5 text-primary" />
                  )}
                  <span>
                    Consultation with {activeConsultation.patientName}
                  </span>
                </div>
                <Badge className="status-available">Active</Badge>
              </CardTitle>
              <CardDescription>
                ABHA ID: {activeConsultation.patientAbhaId} • Symptoms:{" "}
                {activeConsultation.symptoms}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Consultation Interface Simulation */}
              <div className="bg-muted rounded-xl p-6 text-center">
                {activeConsultation.consultationType === "video" ? (
                  <div className="space-y-4">
                    <div className="w-32 h-32 bg-primary/20 rounded-full mx-auto flex items-center justify-center">
                      <Video className="h-12 w-12 text-primary" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Video consultation in progress...
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="w-32 h-32 bg-secondary/20 rounded-full mx-auto flex items-center justify-center">
                      <MessageCircle className="h-12 w-12 text-secondary" />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Chat consultation active...
                    </p>
                  </div>
                )}
              </div>

              {/* Patient DHP Report Section */}
              {patientDhpReport && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-semibold flex items-center space-x-2">
                        <Stethoscope className="h-5 w-5 text-primary" />
                        <span>Patient's DHP Report</span>
                      </h3>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                          {new Date(
                            patientDhpReport.checkupDate
                          ).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        className={`${
                          patientDhpReport.overallHealthStatus ===
                            "excellent" ||
                          patientDhpReport.overallHealthStatus === "good"
                            ? "bg-green-100 text-green-800"
                            : patientDhpReport.overallHealthStatus === "fair"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {patientDhpReport.overallHealthStatus
                          .charAt(0)
                          .toUpperCase() +
                          patientDhpReport.overallHealthStatus.slice(1)}
                      </Badge>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowDhpReport(true)}
                      >
                        <FileText className="h-4 w-4 mr-2" />
                        View Full Report
                      </Button>
                    </div>
                  </div>

                  <Card className="p-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Temperature</p>
                        <p className="font-semibold">
                          {patientDhpReport.vitals.bodyTemperature.value}°F
                        </p>
                        <Badge
                          className={`${
                            patientDhpReport.vitals.bodyTemperature.status ===
                            "normal"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          } text-xs`}
                        >
                          {patientDhpReport.vitals.bodyTemperature.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Blood Pressure</p>
                        <p className="font-semibold">
                          {patientDhpReport.vitals.bloodPressure.systolic}/
                          {patientDhpReport.vitals.bloodPressure.diastolic} mmHg
                        </p>
                        <Badge
                          className={`${
                            patientDhpReport.vitals.bloodPressure.status ===
                            "normal"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          } text-xs`}
                        >
                          {patientDhpReport.vitals.bloodPressure.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Oxygen Level</p>
                        <p className="font-semibold">
                          {patientDhpReport.vitals.oxygenLevel.value}%
                        </p>
                        <Badge
                          className={`${
                            patientDhpReport.vitals.oxygenLevel.status ===
                            "normal"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          } text-xs`}
                        >
                          {patientDhpReport.vitals.oxygenLevel.status}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Pulse Rate</p>
                        <p className="font-semibold">
                          {patientDhpReport.vitals.pulseRate.value} bpm
                        </p>
                        <Badge
                          className={`${
                            patientDhpReport.vitals.pulseRate.status ===
                            "normal"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          } text-xs`}
                        >
                          {patientDhpReport.vitals.pulseRate.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="mt-4 text-xs text-muted-foreground">
                      <p>Facility: {patientDhpReport.facilityName}</p>
                    </div>
                  </Card>
                </div>
              )}

              {!patientDhpReport && activeConsultation && (
                <div className="p-4 border rounded-lg bg-muted/50">
                  <div className="flex items-center space-x-2 text-muted-foreground">
                    <Stethoscope className="h-4 w-4" />
                    <span className="text-sm">
                      No DHP report available for this patient
                    </span>
                  </div>
                </div>
              )}

              {/* Prescription Form */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Create Prescription</h3>

                <div className="space-y-2">
                  <Label htmlFor="diagnosis">Diagnosis</Label>
                  <Input
                    id="diagnosis"
                    placeholder="Enter diagnosis"
                    value={prescriptionForm.diagnosis}
                    onChange={(e) =>
                      setPrescriptionForm((prev) => ({
                        ...prev,
                        diagnosis: e.target.value,
                      }))
                    }
                    className="input-medical"
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Medicines</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={addMedicine}
                      className="flex items-center space-x-2"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Medicine</span>
                    </Button>
                  </div>

                  {prescriptionForm.medicines.map((medicine, index) => (
                    <Card key={index} className="p-4">
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <Label className="text-xs">Medicine</Label>
                          <Select
                            value={medicine.name}
                            onValueChange={(value) =>
                              updateMedicine(index, "name", value)
                            }
                          >
                            <SelectTrigger className="h-9">
                              <SelectValue placeholder="Select medicine" />
                            </SelectTrigger>
                            <SelectContent>
                              {mockMedicines.map((med) => (
                                <SelectItem key={med.id} value={med.name}>
                                  {med.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="text-xs">Dosage</Label>
                          <Input
                            placeholder="e.g., 1 tablet"
                            value={medicine.dosage}
                            onChange={(e) =>
                              updateMedicine(index, "dosage", e.target.value)
                            }
                            className="h-9"
                          />
                        </div>
                        <div>
                          <Label className="text-xs">Frequency</Label>
                          <Select
                            value={medicine.frequency}
                            onValueChange={(value) =>
                              updateMedicine(index, "frequency", value)
                            }
                          >
                            <SelectTrigger className="h-9">
                              <SelectValue placeholder="Frequency" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Once daily">
                                Once daily
                              </SelectItem>
                              <SelectItem value="Twice daily">
                                Twice daily
                              </SelectItem>
                              <SelectItem value="Thrice daily">
                                Thrice daily
                              </SelectItem>
                              <SelectItem value="Four times daily">
                                Four times daily
                              </SelectItem>
                              <SelectItem value="As needed">
                                As needed
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="flex items-end space-x-2">
                          <div className="flex-1">
                            <Label className="text-xs">Duration</Label>
                            <Input
                              placeholder="e.g., 5 days"
                              value={medicine.duration}
                              onChange={(e) =>
                                updateMedicine(
                                  index,
                                  "duration",
                                  e.target.value
                                )
                              }
                              className="h-9"
                            />
                          </div>
                          {prescriptionForm.medicines.length > 1 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => removeMedicine(index)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="advice">Doctor's Advice</Label>
                  <Textarea
                    id="advice"
                    placeholder="Enter advice for the patient..."
                    value={prescriptionForm.advice}
                    onChange={(e) =>
                      setPrescriptionForm((prev) => ({
                        ...prev,
                        advice: e.target.value,
                      }))
                    }
                    className="input-medical"
                  />
                </div>

                <div className="flex justify-end space-x-4">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setIsConsulting(false);
                      setActiveConsultation(null);
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={savePrescription}
                    className="btn-medical-primary flex items-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Save to ABHA</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          // Main Dashboard
          <Tabs defaultValue="requests" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-8">
              <TabsTrigger
                value="requests"
                className="flex items-center space-x-2"
              >
                <Clock className="h-4 w-4" />
                <span>
                  {t("consultation_requests")} ({pendingRequests.length})
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="active"
                className="flex items-center space-x-2"
              >
                <Video className="h-4 w-4" />
                <span>
                  {t("active_consultations")} ({acceptedRequests.length})
                </span>
              </TabsTrigger>
              <TabsTrigger
                value="completed"
                className="flex items-center space-x-2"
              >
                <CheckCircle className="h-4 w-4" />
                <span>
                  {t("completed_consultations")} ({completedRequests.length})
                </span>
              </TabsTrigger>
            </TabsList>

            {/* Consultation Requests Tab */}
            <TabsContent value="requests" className="space-y-6">
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle>Pending Consultation Requests</CardTitle>
                  <CardDescription>
                    Review and respond to patient consultation requests
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {pendingRequests.length > 0 ? (
                    <div className="space-y-4">
                      {pendingRequests.map((request) => (
                        <Card
                          key={request.id}
                          className="border-l-4 border-l-warning"
                        >
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-semibold">
                                    {request.patientName}
                                  </h4>
                                  <Badge variant="outline">
                                    {request.patientAbhaId}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  <strong>Symptoms:</strong> {request.symptoms}
                                </p>
                                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                                  <span>
                                    📅{" "}
                                    {new Date(
                                      request.timestamp
                                    ).toLocaleString()}
                                  </span>
                                  <Badge
                                    variant={
                                      request.consultationType === "video"
                                        ? "default"
                                        : "secondary"
                                    }
                                  >
                                    {request.consultationType === "video" ? (
                                      <>
                                        <Video className="h-3 w-3 mr-1" />
                                        Video Call
                                      </>
                                    ) : (
                                      <>
                                        <MessageCircle className="h-3 w-3 mr-1" />
                                        Chat
                                      </>
                                    )}
                                  </Badge>
                                </div>
                              </div>

                              <div className="flex space-x-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() =>
                                    handleRejectRequest(request.id)
                                  }
                                  className="flex items-center space-x-1"
                                >
                                  <X className="h-4 w-4" />
                                  <span>Decline</span>
                                </Button>
                                <Button
                                  onClick={() => handleAcceptRequest(request)}
                                  className="btn-medical-primary flex items-center space-x-1"
                                  size="sm"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                  <span>Accept</span>
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        No pending consultation requests
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Active Consultations Tab */}
            <TabsContent value="active" className="space-y-6">
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle>Active Consultations</CardTitle>
                  <CardDescription>
                    Currently accepted consultations awaiting completion
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {acceptedRequests.length > 0 ? (
                    <div className="space-y-4">
                      {acceptedRequests.map((request) => (
                        <Card
                          key={request.id}
                          className="border-l-4 border-l-primary"
                        >
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-semibold">
                                    {request.patientName}
                                  </h4>
                                  <Badge variant="outline">
                                    {request.patientAbhaId}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  <strong>Symptoms:</strong> {request.symptoms}
                                </p>
                              </div>

                              <Button
                                onClick={() => {
                                  setActiveConsultation(request);
                                  setIsConsulting(true);
                                  // Load patient's DHP report automatically
                                  loadPatientDhpReport(request.patientAbhaId);
                                }}
                                className="btn-medical-primary"
                              >
                                Start Consultation
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Video className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        No active consultations
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Completed Consultations Tab */}
            <TabsContent value="completed" className="space-y-6">
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle>Completed Consultations</CardTitle>
                  <CardDescription>
                    Previously completed consultations and prescriptions
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  {completedRequests.length > 0 ? (
                    <div className="space-y-4">
                      {completedRequests.map((request) => (
                        <Card
                          key={request.id}
                          className="border-l-4 border-l-success"
                        >
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <h4 className="font-semibold">
                                    {request.patientName}
                                  </h4>
                                  <Badge variant="outline">
                                    {request.patientAbhaId}
                                  </Badge>
                                  <Badge className="status-available">
                                    Completed
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  <strong>Symptoms:</strong> {request.symptoms}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Completed:{" "}
                                  {new Date(
                                    request.timestamp
                                  ).toLocaleDateString()}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <CheckCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        No completed consultations yet
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {/* DHP Report Dialog */}
        <Dialog open={showDhpReport} onOpenChange={setShowDhpReport}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Patient's DHP Report</DialogTitle>
              <DialogDescription>
                Comprehensive health checkup report for{" "}
                {activeConsultation?.patientName}
              </DialogDescription>
            </DialogHeader>
            {patientDhpReport && (
              <DHPReport
                report={patientDhpReport}
                showPatientInfo={true}
                onClose={() => setShowDhpReport(false)}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default DoctorDashboard;
