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
// removed free-text symptom input in favor of questionnaire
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
  FileText,
  Video,
  MessageCircle,
  Search,
  Pill,
  Download,
  Clock,
  User,
  Heart,
  LogOut,
  // Mic,
  WifiOff,
  Wifi,
  CheckCircle,
  Mic,
  Square,
  Stethoscope,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  mockDoctors,
  mockPrescriptions,
  mockMedicines,
  mockPharmacies,
  mockPharmacyStock,
  ConsultationRequest,
  STORAGE_KEYS,
  saveToStorage,
  getFromStorage,
} from "@/data/mockData";

const PatientDashboard = () => {
  const { currentUser, isLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [offlineMode, setOfflineMode] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  // Questionnaire state
  const [patientType, setPatientType] = useState<"adult" | "child" | "">("");
  const [primarySymptom, setPrimarySymptom] = useState<
    "fever" | "chest_pain" | "cough_cold" | "general" | ""
  >("");
  const [duration, setDuration] = useState<"lt2" | "3to7" | "gt7" | "">("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe" | "">(
    ""
  );
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [consultationMode, setConsultationMode] = useState<"video" | "chat">(
    "video"
  );
  // Simulated call flow state
  const [isInCall, setIsInCall] = useState(false);
  const [callType, setCallType] = useState<"video" | "voice" | "chat" | "none">(
    "none"
  );
  const [showNetworkAlert, setShowNetworkAlert] = useState(false);
  const [medicineSearch, setMedicineSearch] = useState("");
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  // Medicine finder upload/extraction state
  const [isExtracting, setIsExtracting] = useState(false);
  const [uploadedPrescriptionName, setUploadedPrescriptionName] =
    useState<string>("");
  const [selectFromRecordsOpen, setSelectFromRecordsOpen] = useState(false);
  const [selectedMedicines, setSelectedMedicines] = useState<string[]>([]);
  // AI-like step-by-step questionnaire state
  type Answers = {
    patientType?: "adult" | "child";
    primarySymptom?: "fever" | "chest_pain" | "cough_cold" | "general";
    duration?: "lt2" | "3to7" | "gt7";
    severity?: "mild" | "moderate" | "severe";
  };
  const [answers, setAnswers] = useState<Answers>({});
  const [stepIndex, setStepIndex] = useState(0);
  const [isAssessing, setIsAssessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  // Free-text AI chat flow
  const [initialSymptomsText, setInitialSymptomsText] = useState("");
  const [isChatStarted, setIsChatStarted] = useState(false);
  const followupQuestions = [
    "When did these symptoms start?",
    "Do you have any ongoing conditions or medications?",
    "Any chest pain, breathlessness, or severe discomfort?",
    "Is the patient a child or adult?",
  ];
  const [questionIndex, setQuestionIndex] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [chatQA, setChatQA] = useState<{ q: string; a: string }[]>([]);
  // Voice assistant state
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [supportsSTT, setSupportsSTT] = useState<boolean>(false);
  const [supportsTTS, setSupportsTTS] = useState<boolean>(false);
  const [voiceStatus, setVoiceStatus] = useState<string>("");

  // Setup feature detection
  React.useEffect(() => {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    setSupportsSTT(!!SR);
    setSupportsTTS(
      typeof window !== "undefined" && "speechSynthesis" in window
    );
  }, []);

  // TTS helper
  const speak = (text: string) => {
    if (!supportsTTS) return;
    try {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    } catch {}
  };

  // STT single-prompt recognizer
  const recognizeOnce = (): Promise<string> => {
    return new Promise((resolve, reject) => {
      const SR =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      if (!SR) return reject(new Error("STT not supported"));
      const recognition = new SR();
      recognition.lang = "en-IN";
      recognition.continuous = false;
      recognition.interimResults = false;
      let handled = false;
      recognition.onresult = (event: any) => {
        handled = true;
        const transcript = event.results[0][0].transcript as string;
        resolve(transcript);
      };
      recognition.onerror = () => {
        if (!handled) reject(new Error("recognition error"));
      };
      recognition.onend = () => {
        if (!handled) resolve("");
      };
      try {
        recognition.start();
      } catch {
        resolve("");
      }
    });
  };

  const startVoiceSession = async () => {
    if (!supportsSTT && !supportsTTS) return;
    setIsVoiceActive(true);
    setVoiceStatus("Processing");

    // Initialize minimal flow: show progress for ~4.5s then complete
    if (!isChatStarted) {
      setIsChatStarted(true);
      setQuestionIndex(0);
    }

    try {
      speak(t("talking_with_ai_doctor") + ". Please hold on.");
    } catch {}

    setTimeout(() => {
      setIsCompleted(true);
      setIsVoiceActive(false);
      setVoiceStatus("Completed");
      try {
        speak("Thank you. I will now suggest suitable doctors for you.");
      } catch {}
    }, 4500);
  };

  const stopVoiceSession = () => {
    setIsVoiceActive(false);
    setVoiceStatus("Stopped");
    try {
      if (supportsTTS) window.speechSynthesis.cancel();
    } catch {}
  };

  useEffect(() => {
    if (isLoading) return;
    if (!currentUser || currentUser.role !== "patient") {
      navigate("/login");
      return;
    }
    loadHealthRecords();
  }, [currentUser, isLoading, navigate]);

  const loadHealthRecords = () => {
    // Load from localStorage first (offline)
    const offlineRecords = getFromStorage(
      `${STORAGE_KEYS.HEALTH_RECORDS}_${currentUser?.abhaId}`
    );
    if (offlineRecords) {
      setPrescriptions(offlineRecords);
    }

    // Simulate fetching from server
    const serverRecords = mockPrescriptions.filter(
      (p) => p.patientAbhaId === currentUser?.abhaId
    );
    setPrescriptions(serverRecords);

    // Save to offline storage
    saveToStorage(
      `${STORAGE_KEYS.HEALTH_RECORDS}_${currentUser?.abhaId}`,
      serverRecords
    );
  };

  const handleConsultationRequest = () => {
    const summary = buildSymptomsSummary();
    const finalSymptoms = summary || symptoms;
    if (!finalSymptoms || !selectedDoctor) {
      toast({
        title: "Missing Information",
        description: "Please answer the questionnaire and select a doctor",
        variant: "destructive",
      });
      return;
    }

    const consultationRequest: ConsultationRequest = {
      id: `cons_${Date.now()}`,
      patientId: currentUser?.id || "",
      patientName: currentUser?.name || "",
      patientAbhaId: currentUser?.abhaId || "",
      doctorId: selectedDoctor,
      symptoms: finalSymptoms,
      status: "pending",
      timestamp: new Date().toISOString(),
      consultationType: consultationMode,
    };

    // Save to localStorage
    const existingRequests =
      getFromStorage(STORAGE_KEYS.CONSULTATION_REQUESTS) || [];
    saveToStorage(STORAGE_KEYS.CONSULTATION_REQUESTS, [
      ...existingRequests,
      consultationRequest,
    ]);

    toast({
      title: "Consultation Requested",
      description: "Your consultation request has been sent to the doctor",
    });

    setSymptoms("");
    setSelectedDoctor("");
  };

  // Generate a summary string for the consultation request based on questionnaire
  const buildSymptomsSummary = () => {
    const typeLabel =
      patientType === "adult"
        ? "Adult"
        : patientType === "child"
        ? "Child"
        : "Unknown";
    const symptomLabel =
      primarySymptom === "fever"
        ? "Fever"
        : primarySymptom === "chest_pain"
        ? "Chest Pain"
        : primarySymptom === "cough_cold"
        ? "Cough/Cold"
        : primarySymptom === "general"
        ? "General Checkup"
        : "Unknown";
    const durationLabel =
      duration === "lt2"
        ? "<2 days"
        : duration === "3to7"
        ? "3-7 days"
        : duration === "gt7"
        ? ">7 days"
        : "Unknown";
    const severityLabel = severity
      ? severity.charAt(0).toUpperCase() + severity.slice(1)
      : "Unknown";
    return `${typeLabel}, Primary: ${symptomLabel}, Duration: ${durationLabel}, Severity: ${severityLabel}`;
  };

  const searchMedicine = () => {
    if (!medicineSearch) return [];

    const availableMedicine = mockMedicines.filter(
      (med) =>
        med.name.toLowerCase().includes(medicineSearch.toLowerCase()) ||
        med.salt.toLowerCase().includes(medicineSearch.toLowerCase())
    );

    return availableMedicine.map((med) => {
      const availability = mockPharmacies
        .map((pharmacy) => {
          const stock = mockPharmacyStock.find(
            (s) => s.pharmacyId === pharmacy.id && s.medicineId === med.id
          );
          return {
            pharmacy,
            stock: stock?.quantity || 0,
          };
        })
        .filter((item) => item.stock > 0)
        .sort((a, b) => {
          const isGov = (p: typeof a.pharmacy) =>
            p.type === "hospital" ||
            /civil hospital/i.test(p.name) ||
            /civil hospital/i.test(p.location);
          return (isGov(b.pharmacy) ? 1 : 0) - (isGov(a.pharmacy) ? 1 : 0);
        });

      return { medicine: med, availability };
    });
  };

  // Multi-medicine availability by exact name match
  const searchAvailabilityByName = (name: string) => {
    const med = mockMedicines.find(
      (m) => m.name.toLowerCase() === name.toLowerCase()
    );
    if (!med) return null;
    const availability = mockPharmacies
      .map((pharmacy) => {
        const stock = mockPharmacyStock.find(
          (s) => s.pharmacyId === pharmacy.id && s.medicineId === med.id
        );
        return {
          pharmacy,
          stock: stock?.quantity || 0,
        };
      })
      .filter((item) => item.stock > 0)
      .sort((a, b) => {
        const isGov = (p: typeof a.pharmacy) =>
          p.type === "hospital" ||
          /civil hospital/i.test(p.name) ||
          /civil hospital/i.test(p.location);
        return (isGov(b.pharmacy) ? 1 : 0) - (isGov(a.pharmacy) ? 1 : 0);
      });
    return { medicine: med, availability };
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Step handler for AI-like questionnaire (legacy buttons flow - retained but unused)
  const handleAnswer = (
    key: keyof Answers,
    value:
      | "adult"
      | "child"
      | "fever"
      | "chest_pain"
      | "cough_cold"
      | "general"
      | "lt2"
      | "3to7"
      | "gt7"
      | "mild"
      | "moderate"
      | "severe"
  ) => {
    const next = { ...answers, [key]: value };
    setAnswers(next);
    setIsAssessing(true);
    setTimeout(() => {
      setIsAssessing(false);
      const nextStep = stepIndex + 1;
      if (nextStep >= 4) {
        setIsCompleted(true);
        // sync existing fields used downstream
        if (next.patientType) setPatientType(next.patientType);
        if (next.primarySymptom) setPrimarySymptom(next.primarySymptom);
        if (next.duration) setDuration(next.duration);
        if (next.severity) setSeverity(next.severity);
      } else {
        setStepIndex(nextStep);
      }
    }, 600);
  };

  // Free-text chat flow handlers
  const startAssessment = () => {
    if (!initialSymptomsText.trim()) return;
    setIsChatStarted(true);
    setQuestionIndex(0);
    setChatQA([]);
    setIsCompleted(false);
  };

  const submitAnswer = () => {
    const q = followupQuestions[questionIndex];
    const a = currentAnswer.trim();
    if (!a) return;
    const updated = [...chatQA, { q, a }];
    setChatQA(updated);
    setCurrentAnswer("");
    setIsAssessing(true);
    setTimeout(() => {
      setIsAssessing(false);
      if (questionIndex + 1 >= followupQuestions.length) {
        setIsCompleted(true);
      } else {
        setQuestionIndex(questionIndex + 1);
      }
    }, 500);
  };

  // Build combined text for specialty inference and request summary
  const combinedSymptomsText = (
    initialSymptomsText +
    "\n" +
    chatQA.map((p) => `${p.q} ${p.a}`).join("\n")
  ).trim();

  // Determine recommended specialization from combined free-text
  const recommendedSpecialization:
    | "Cardiologist"
    | "Pediatrician"
    | "General Physician"
    | "" = (() => {
    if (!combinedSymptomsText) return "General Physician";
    const t = combinedSymptomsText.toLowerCase();
    const hasSevere = /severe|faint|collapse|unbearable/.test(t);
    const hasChest =
      /chest|breathless|breathlessness|shortness of breath|heart/.test(t);
    const mentionsChild = /child|baby|infant|kid|pediatric/.test(t);
    if (hasChest || hasSevere) return "Cardiologist";
    if (mentionsChild) return "Pediatrician";
    return "General Physician";
  })();

  const filteredDoctors = mockDoctors.filter((doctor) => {
    if (!recommendedSpecialization) return doctor.isAvailable;
    return doctor.specialization === recommendedSpecialization;
  });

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
                {t("patient_portal")}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-2">
              <User className="h-4 w-4" />
              <span>{currentUser?.name}</span>
            </Badge>
            <Badge variant="secondary" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>{currentUser?.abhaId}</span>
            </Badge>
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
        <Tabs defaultValue="consultation" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger
              value="consultation"
              className="flex items-center space-x-2"
            >
              <Video className="h-4 w-4" />
              <span>{t("consultation_tab")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="records"
              className="flex items-center space-x-2"
            >
              <FileText className="h-4 w-4" />
              <span>{t("health_records_tab")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="medicines"
              className="flex items-center space-x-2"
            >
              <Pill className="h-4 w-4" />
              <span>{t("medicine_finder_tab")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="flex items-center space-x-2"
            >
              <User className="h-4 w-4" />
              <span>{t("profile")}</span>
            </TabsTrigger>
          </TabsList>

          {/* Consultation Tab */}
          <TabsContent value="consultation" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Video className="h-5 w-5 text-primary" />
                  <span>{t("ai_powered_consultations")}</span>
                </CardTitle>
                <CardDescription>{t("ai_consultations_desc")}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Network Simulation */}
                <div className="flex items-center space-x-4 p-4 bg-muted rounded-xl">
                  <Label className="text-sm font-medium">
                    Network Simulation:
                  </Label>
                  <Button
                    variant={offlineMode ? "destructive" : "secondary"}
                    size="sm"
                    onClick={() => {
                      setOfflineMode(!offlineMode);
                      setConsultationMode(offlineMode ? "video" : "chat");
                    }}
                    className="flex items-center space-x-2"
                  >
                    {offlineMode ? (
                      <WifiOff className="h-4 w-4" />
                    ) : (
                      <Wifi className="h-4 w-4" />
                    )}
                    <span>
                      {offlineMode ? t("poor_network") : t("good_network")}
                    </span>
                  </Button>

                  {/* Voice Assistant Controls */}
                  <div className="ml-auto flex items-center gap-2">
                    <Badge variant="outline" className="hidden md:inline-flex">
                      {supportsSTT || supportsTTS
                        ? isVoiceActive
                          ? `Voice: ${voiceStatus || "On"}`
                          : "Voice: Off"
                        : "Voice: Unsupported"}
                    </Badge>
                    <Button
                      size="sm"
                      onClick={
                        isVoiceActive ? stopVoiceSession : startVoiceSession
                      }
                      disabled={!supportsSTT && !supportsTTS}
                      className={`${
                        isVoiceActive ? "" : "btn-medical-primary"
                      } flex items-center gap-2`}
                      variant={isVoiceActive ? "secondary" : undefined}
                      aria-label={
                        isVoiceActive
                          ? t("stop_checking")
                          : t("ai_symptom_checker")
                      }
                    >
                      {isVoiceActive ? (
                        <Square className="h-4 w-4" />
                      ) : (
                        <Stethoscope className="h-4 w-4" />
                      )}
                      {isVoiceActive
                        ? t("stop_checking")
                        : t("ai_symptom_checker")}
                    </Button>
                  </div>
                </div>

                {/* Symptom Questionnaire */}
                <div className="space-y-4">
                  {!isChatStarted && (
                    <div className="space-y-2">
                      <Label htmlFor="initial-symptoms">
                        Describe Your Symptoms
                      </Label>
                      <textarea
                        id="initial-symptoms"
                        className="input-medical min-h-[120px]"
                        placeholder="Describe your symptoms in your own words..."
                        value={initialSymptomsText}
                        onChange={(e) => setInitialSymptomsText(e.target.value)}
                      />
                      <div className="flex justify-end">
                        <Button
                          className="btn-medical-primary"
                          onClick={startAssessment}
                        >
                          Start Assessment
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Voice-only progress state: hide questionnaire while voice is active */}
                  {isVoiceActive && !isCompleted && (
                    <div className="p-6 border rounded-xl bg-muted/50 text-center space-y-2">
                      <p className="font-medium">
                        {t("talking_with_ai_doctor")}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {voiceStatus || "Processing"}
                      </p>
                    </div>
                  )}

                  {isChatStarted && !isCompleted && !isVoiceActive && (
                    <div className="space-y-3">
                      <Label>AI Follow-up</Label>
                      <div className="p-4 border rounded-xl bg-muted/50 space-y-3">
                        {chatQA.map((p, idx) => (
                          <div key={idx} className="text-sm">
                            <p className="font-medium">Q: {p.q}</p>
                            <p className="text-muted-foreground">A: {p.a}</p>
                          </div>
                        ))}
                        {!isAssessing ? (
                          <>
                            <p className="font-medium">
                              {followupQuestions[questionIndex]}
                            </p>
                            <Input
                              placeholder="Type your answer"
                              value={currentAnswer}
                              onChange={(e) => setCurrentAnswer(e.target.value)}
                            />
                            <div className="flex justify-end">
                              <Button
                                variant="secondary"
                                onClick={submitAnswer}
                              >
                                Next
                              </Button>
                            </div>
                          </>
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            Analyzing your answer...
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {isCompleted && (
                    <div className="space-y-3">
                      <div className="p-3 bg-primary/5 border border-primary/20 rounded">
                        <p className="text-sm">
                          Suggested specialty:{" "}
                          <strong>{recommendedSpecialization}</strong>
                        </p>
                      </div>
                      <div className="p-3 bg-muted rounded">
                        <p className="text-xs text-muted-foreground">Summary</p>
                        <p className="text-sm whitespace-pre-wrap">
                          {combinedSymptomsText}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Doctor Selection */}
                {isCompleted && recommendedSpecialization && (
                  <div className="space-y-4">
                    <Label>AI Recommended Doctors</Label>
                    <div className="grid gap-4">
                      {filteredDoctors.map((doctor) => (
                        <Card
                          key={doctor.id}
                          className={`cursor-pointer transition-all border-2 ${
                            selectedDoctor === doctor.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          }`}
                          onClick={() => setSelectedDoctor(doctor.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <h4 className="font-semibold">{doctor.name}</h4>
                                <p className="text-sm text-muted-foreground">
                                  {doctor.specialization}
                                </p>
                                {doctor.hospitalName && (
                                  <p className="text-xs text-muted-foreground">
                                    {doctor.hospitalName}
                                  </p>
                                )}
                                <p className="text-sm">
                                  {doctor.experience} years exp
                                </p>
                              </div>
                              <div className="flex flex-col items-end space-y-2">
                                <Badge
                                  className={
                                    doctor.isAvailable
                                      ? "status-available"
                                      : "status-busy"
                                  }
                                >
                                  {doctor.isAvailable ? "Available" : "Busy"}
                                </Badge>
                                <div className="text-xs text-muted-foreground">
                                  ⭐ {doctor.rating}
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                )}

                {/* Consultation Mode */}
                {selectedDoctor && (
                  <div className="space-y-4">
                    <Label>Consultation Mode</Label>
                    <div className="flex space-x-4">
                      <Button
                        variant={
                          consultationMode === "video" ? "default" : "outline"
                        }
                        onClick={() => {
                          setConsultationMode("video");
                          setIsInCall(true);
                          setCallType("video");
                          setShowNetworkAlert(false);
                          // Simulate network degradation after 2.5s
                          setTimeout(() => {
                            setShowNetworkAlert(true);
                          }, 2500);
                        }}
                        disabled={offlineMode}
                        className="flex items-center space-x-2"
                      >
                        <Video className="h-4 w-4" />
                        <span>Video Call</span>
                      </Button>
                      <Button
                        variant={
                          consultationMode === "chat" ? "default" : "outline"
                        }
                        onClick={() => setConsultationMode("chat")}
                        className="flex items-center space-x-2"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Chat</span>
                      </Button>
                    </div>

                    {/* Simulated Call UI */}
                    {isInCall && (
                      <div className="border rounded-xl overflow-hidden">
                        {callType === "video" && (
                          <div className="bg-black/90 text-white h-64 relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center">
                                <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-4 animate-pulse"></div>
                                <p className="text-sm text-white/80">
                                  Connecting video...
                                </p>
                              </div>
                            </div>
                            <div className="absolute bottom-3 left-3 text-xs bg-white/10 px-2 py-1 rounded">
                              00:00
                            </div>
                            <div className="absolute bottom-3 right-3 space-x-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  setIsInCall(false);
                                  setCallType("none");
                                }}
                              >
                                End
                              </Button>
                            </div>
                          </div>
                        )}
                        {callType === "voice" && (
                          <div className="bg-zinc-900 text-white h-48 relative flex items-center justify-center">
                            <div className="text-center">
                              <div className="w-16 h-16 bg-white/10 rounded-full mx-auto mb-3 animate-ping"></div>
                              <p className="text-sm text-white/80">
                                Voice call in progress...
                              </p>
                            </div>
                            <div className="absolute bottom-3 right-3 space-x-2">
                              <Button
                                size="sm"
                                variant="secondary"
                                onClick={() => {
                                  setIsInCall(false);
                                  setCallType("none");
                                }}
                              >
                                End
                              </Button>
                            </div>
                          </div>
                        )}
                        {callType === "chat" && (
                          <div className="bg-card h-48 p-4 flex flex-col">
                            <div className="flex-1 overflow-auto space-y-2 text-sm">
                              <div className="self-start bg-muted rounded px-3 py-2 max-w-[70%]">
                                Hello, how can I assist you today?
                              </div>
                              <div className="self-end bg-primary text-primary-foreground rounded px-3 py-2 max-w-[70%]">
                                I have a headache and fever.
                              </div>
                            </div>
                            <div className="mt-3 flex items-center gap-2">
                              <Input placeholder="Type a message" />
                              <Button size="sm">Send</Button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Bad network alert with options */}
                    {showNetworkAlert && callType === "video" && (
                      <div className="p-4 bg-warning/10 border border-warning/20 rounded-xl flex items-center justify-between">
                        <div className="text-sm">
                          <p className="font-medium text-warning">
                            Network Issue Detected
                          </p>
                          <p className="text-muted-foreground">
                            Poor network. Switch to another mode?
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setCallType("voice");
                              setShowNetworkAlert(false);
                            }}
                          >
                            Switch to Voice
                          </Button>
                          <Button
                            size="sm"
                            className="btn-medical-primary"
                            onClick={() => {
                              setCallType("chat");
                              setShowNetworkAlert(false);
                            }}
                          >
                            Switch to Chat
                          </Button>
                        </div>
                      </div>
                    )}

                    <Button
                      onClick={() => {
                        const summary =
                          combinedSymptomsText || buildSymptomsSummary();
                        setSymptoms(summary);
                        handleConsultationRequest();
                      }}
                      className="btn-medical-primary w-full"
                      disabled={
                        !isCompleted ||
                        !recommendedSpecialization ||
                        !selectedDoctor
                      }
                    >
                      Request Consultation
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Health Records Tab */}
          <TabsContent value="records" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <span>My Health Records</span>
                </CardTitle>
                <CardDescription>
                  Access your medical history, prescriptions, and health data
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex space-x-4">
                  <Button
                    onClick={loadHealthRecords}
                    className="btn-medical-primary"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Fetch Latest Records
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      const offlineRecords = getFromStorage(
                        `${STORAGE_KEYS.HEALTH_RECORDS}_${currentUser?.abhaId}`
                      );
                      if (offlineRecords) {
                        setPrescriptions(offlineRecords);
                        toast({
                          title: "Offline Records Loaded",
                          description: "Showing cached health records",
                        });
                      }
                    }}
                  >
                    <WifiOff className="h-4 w-4 mr-2" />
                    View Offline Records
                  </Button>
                </div>

                {prescriptions.length > 0 ? (
                  <div className="grid gap-4">
                    {prescriptions.map((prescription) => (
                      <Card
                        key={prescription.id}
                        className="border-l-4 border-l-primary"
                      >
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="font-semibold">
                                {prescription.diagnosis}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                Dr. {prescription.doctorName} •{" "}
                                {prescription.date}
                              </p>
                            </div>
                            <Badge
                              variant="secondary"
                              className="flex items-center space-x-1"
                            >
                              <CheckCircle className="h-3 w-3" />
                              <span>Verified</span>
                            </Badge>
                          </div>

                          <div className="space-y-2">
                            <h5 className="font-medium text-sm">
                              Prescribed Medicines:
                            </h5>
                            {prescription.medicines.map(
                              (med: any, idx: number) => (
                                <div
                                  key={idx}
                                  className="text-sm bg-muted p-2 rounded"
                                >
                                  <strong>{med.name}</strong> - {med.dosage},{" "}
                                  {med.frequency}, {med.duration}
                                </div>
                              )
                            )}
                          </div>

                          {prescription.advice && (
                            <div className="mt-4 p-3 bg-success/10 border border-success/20 rounded">
                              <p className="text-sm">
                                <strong>Doctor's Advice:</strong>{" "}
                                {prescription.advice}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      No health records found. Start a consultation to build
                      your medical history.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Medicine Finder Tab */}
          <TabsContent value="medicines" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Pill className="h-5 w-5 text-primary" />
                  <span>Smart Medicine Finder</span>
                </CardTitle>
                <CardDescription>
                  Find medicine availability at nearby pharmacies in real-time
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="flex flex-wrap gap-2 items-center">
                  <Dialog
                    open={selectFromRecordsOpen}
                    onOpenChange={setSelectFromRecordsOpen}
                  >
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        onClick={() => setSelectFromRecordsOpen(true)}
                      >
                        Use Prescription from Records
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Select a Prescription</DialogTitle>
                        <DialogDescription>
                          Choose one of your saved prescriptions to extract
                          medicines.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-3 max-h-64 overflow-auto">
                        {prescriptions.length > 0 ? (
                          prescriptions.map((p) => (
                            <Card
                              key={p.id}
                              className="cursor-pointer"
                              onClick={() => {
                                setUploadedPrescriptionName(
                                  p.diagnosis || p.id
                                );
                                toast({
                                  title: "Prescription selected",
                                  description:
                                    "AI is extracting medicine names...",
                                });
                                setSelectFromRecordsOpen(false);
                                setIsExtracting(true);
                                setTimeout(() => {
                                  setIsExtracting(false);
                                  const names = (p.medicines || [])
                                    .map((m: any) => m.name)
                                    .filter(Boolean);
                                  if (names.length > 0) {
                                    setSelectedMedicines(names);
                                    setMedicineSearch("");
                                  } else {
                                    // fallback to a single medicine search
                                    const fallback =
                                      prescriptions[0]?.medicines?.[0]?.name ||
                                      "Paracetamol 500mg";
                                    setSelectedMedicines([fallback]);
                                    setMedicineSearch("");
                                  }
                                }, 2500);
                              }}
                            >
                              <CardContent className="p-3">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <p className="font-medium text-sm">
                                      {p.diagnosis || "Prescription"}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      Dr. {p.doctorName} • {p.date}
                                    </p>
                                  </div>
                                  <Badge variant="secondary">
                                    {p.medicines?.length || 0} meds
                                  </Badge>
                                </div>
                              </CardContent>
                            </Card>
                          ))
                        ) : (
                          <p className="text-sm text-muted-foreground">
                            No prescriptions available. Start a consultation to
                            create one.
                          </p>
                        )}
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Input
                    placeholder="Search for medicine (e.g., Paracetamol, Azithromycin)"
                    value={medicineSearch}
                    onChange={(e) => setMedicineSearch(e.target.value)}
                    className="input-medical"
                  />
                  <Button className="btn-medical-primary">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>

                {isExtracting && (
                  <div className="p-4 rounded-xl border bg-muted/50">
                    <p className="text-sm font-medium">
                      Processing {uploadedPrescriptionName || "prescription"}...
                    </p>
                    <p className="text-sm text-muted-foreground">
                      AI is extracting medicine names (2–3s)
                    </p>
                  </div>
                )}

                {/* Search Results */}
                {selectedMedicines.length > 0 && (
                  <div className="space-y-6">
                    {selectedMedicines.map((name, idx) => {
                      const result = searchAvailabilityByName(name);
                      if (!result)
                        return (
                          <div
                            key={idx}
                            className="text-sm text-muted-foreground"
                          >
                            No data found for {name}
                          </div>
                        );
                      return (
                        <Card key={name}>
                          <CardContent className="p-4">
                            <h5 className="font-semibold mb-1">
                              {result.medicine.name}
                            </h5>
                            <p className="text-sm text-muted-foreground mb-3">
                              {result.medicine.salt} •{" "}
                              {result.medicine.manufacturer}
                            </p>
                            <div className="space-y-2">
                              <Label className="text-sm font-medium">
                                Available at:
                              </Label>
                              {result.availability.length > 0 ? (
                                result.availability.map((item, pharmacyIdx) => (
                                  <div
                                    key={pharmacyIdx}
                                    className="flex justify-between items-center p-3 border rounded"
                                  >
                                    <div>
                                      <h6 className="font-medium">
                                        {item.pharmacy.name}
                                      </h6>
                                      <p className="text-sm text-muted-foreground">
                                        {item.pharmacy.location}
                                      </p>
                                      <p className="text-xs text-muted-foreground">
                                        {item.pharmacy.distance} km away
                                      </p>
                                    </div>
                                    <div className="text-right">
                                      <p className="text-sm font-medium mb-1">
                                        {item.pharmacy.type === "hospital" ||
                                        /civil hospital/i.test(
                                          item.pharmacy.name
                                        ) ||
                                        /civil hospital/i.test(
                                          item.pharmacy.location
                                        )
                                          ? "Free"
                                          : `₹${result.medicine.price}`}
                                      </p>
                                      <Badge
                                        className={
                                          item.stock > 10
                                            ? "status-available"
                                            : "status-busy"
                                        }
                                      >
                                        {item.stock} in stock
                                      </Badge>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <p className="text-sm text-muted-foreground">
                                  Not available at nearby pharmacies
                                </p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
                {medicineSearch && (
                  <div className="space-y-4">
                    <h4 className="font-semibold">
                      Search Results for "{medicineSearch}":
                    </h4>
                    {searchMedicine().map((result, idx) => (
                      <Card key={idx}>
                        <CardContent className="p-4">
                          <h5 className="font-semibold mb-2">
                            {result.medicine.name}
                          </h5>
                          <p className="text-sm text-muted-foreground mb-3">
                            {result.medicine.salt} •{" "}
                            {result.medicine.manufacturer} • ₹
                            {result.medicine.price}
                          </p>

                          <div className="space-y-2">
                            <Label className="text-sm font-medium">
                              Available at:
                            </Label>
                            {result.availability.length > 0 ? (
                              result.availability.map((item, pharmacyIdx) => (
                                <div
                                  key={pharmacyIdx}
                                  className="flex justify-between items-center p-3 border rounded"
                                >
                                  <div>
                                    <h6 className="font-medium">
                                      {item.pharmacy.name}
                                    </h6>
                                    <p className="text-sm text-muted-foreground">
                                      {item.pharmacy.location}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {item.pharmacy.distance} km away
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-sm font-medium mb-1">
                                      {item.pharmacy.type === "hospital" ||
                                      /civil hospital/i.test(
                                        item.pharmacy.name
                                      ) ||
                                      /civil hospital/i.test(
                                        item.pharmacy.location
                                      )
                                        ? "Free"
                                        : `₹${result.medicine.price}`}
                                    </p>
                                    <Badge
                                      className={
                                        item.stock > 10
                                          ? "status-available"
                                          : "status-busy"
                                      }
                                    >
                                      {item.stock} in stock
                                    </Badge>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <p className="text-sm text-muted-foreground">
                                Not available at nearby pharmacies
                              </p>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary" />
                  <span>Profile Information</span>
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Name
                    </Label>
                    <p className="text-lg font-semibold">{currentUser?.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      ABHA ID
                    </Label>
                    <p className="text-lg font-semibold">
                      {currentUser?.abhaId}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Phone
                    </Label>
                    <p className="text-lg">{currentUser?.phone}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">
                      Role
                    </Label>
                    <Badge variant="secondary">{currentUser?.role}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PatientDashboard;
