import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Thermometer,
  Heart,
  Activity,
  Droplets,
  Wind,
  Scale,
  Ruler,
  Stethoscope,
  FileText,
  Download,
  Calendar,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { DHPReport as DHPReportType } from "@/data/mockData";

interface DHPReportProps {
  report: DHPReportType;
  showPatientInfo?: boolean;
  onClose?: () => void;
}

const DHPReport: React.FC<DHPReportProps> = ({
  report,
  showPatientInfo = true,
  onClose,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal":
      case "excellent":
      case "good":
        return "bg-green-100 text-green-800 border-green-200";
      case "high":
      case "fever":
      case "hypertensive":
      case "overweight":
      case "fair":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low":
      case "hypothermia":
      case "underweight":
      case "poor":
        return "bg-red-100 text-red-800 border-red-200";
      case "critical":
      case "diabetic":
      case "obese":
        return "bg-red-200 text-red-900 border-red-300";
      case "abnormal":
        return "bg-orange-100 text-orange-800 border-orange-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
      case "excellent":
      case "good":
        return <CheckCircle className="h-4 w-4" />;
      case "abnormal":
      case "high":
      case "low":
      case "fever":
      case "hypertensive":
      case "overweight":
      case "fair":
        return <AlertTriangle className="h-4 w-4" />;
      case "critical":
      case "diabetic":
      case "obese":
      case "poor":
        return <XCircle className="h-4 w-4" />;
      default:
        return <Activity className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="card-medical">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-6 w-6 text-primary" />
                <span>Digital Health Point Report</span>
              </CardTitle>
              <CardDescription>
                Comprehensive health checkup report
              </CardDescription>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              {onClose && (
                <Button variant="outline" size="sm" onClick={onClose}>
                  Close
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Patient Information */}
          {showPatientInfo && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-muted/50 rounded-lg">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Patient Name
                </p>
                <p className="text-lg font-semibold">{report.patientName}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  ABHA ID
                </p>
                <p className="text-lg font-semibold">{report.patientAbhaId}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Checkup Date
                </p>
                <p className="text-lg font-semibold">
                  {formatDate(report.checkupDate)}
                </p>
              </div>
            </div>
          )}

          {/* Facility Information */}
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Facility Information</h3>
            <p className="text-sm text-muted-foreground">
              {report.facilityName}
            </p>
          </div>

          {/* Overall Health Status */}
          <div className="p-4 border rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold">Overall Health Status</h3>
              <Badge
                className={`${getStatusColor(
                  report.overallHealthStatus
                )} flex items-center space-x-1`}
              >
                {getStatusIcon(report.overallHealthStatus)}
                <span className="capitalize">{report.overallHealthStatus}</span>
              </Badge>
            </div>
          </div>

          {/* Vital Signs */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Vital Signs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Body Temperature */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Thermometer className="h-5 w-5 text-orange-500" />
                  <span className="font-medium">Body Temperature</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.bodyTemperature.value}
                    {report.vitals.bodyTemperature.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.bodyTemperature.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.bodyTemperature.status)}
                    <span className="capitalize">
                      {report.vitals.bodyTemperature.status}
                    </span>
                  </Badge>
                </div>
              </Card>

              {/* Blood Pressure */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="h-5 w-5 text-red-500" />
                  <span className="font-medium">Blood Pressure</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.bloodPressure.systolic}/
                    {report.vitals.bloodPressure.diastolic}
                    {report.vitals.bloodPressure.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.bloodPressure.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.bloodPressure.status)}
                    <span className="capitalize">
                      {report.vitals.bloodPressure.status}
                    </span>
                  </Badge>
                </div>
              </Card>

              {/* Oxygen Level */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  <span className="font-medium">Oxygen Level</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.oxygenLevel.value}
                    {report.vitals.oxygenLevel.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.oxygenLevel.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.oxygenLevel.status)}
                    <span className="capitalize">
                      {report.vitals.oxygenLevel.status}
                    </span>
                  </Badge>
                </div>
              </Card>

              {/* Pulse Rate */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  <span className="font-medium">Pulse Rate</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.pulseRate.value}
                    {report.vitals.pulseRate.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.pulseRate.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.pulseRate.status)}
                    <span className="capitalize">
                      {report.vitals.pulseRate.status}
                    </span>
                  </Badge>
                </div>
              </Card>

              {/* Respiratory Rate */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Wind className="h-5 w-5 text-green-500" />
                  <span className="font-medium">Respiratory Rate</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.respiratoryRate.value}
                    {report.vitals.respiratoryRate.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.respiratoryRate.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.respiratoryRate.status)}
                    <span className="capitalize">
                      {report.vitals.respiratoryRate.status}
                    </span>
                  </Badge>
                </div>
              </Card>

              {/* Blood Sugar */}
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Droplets className="h-5 w-5 text-purple-500" />
                  <span className="font-medium">Blood Sugar</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.bloodSugar.value}
                    {report.vitals.bloodSugar.unit}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.bloodSugar.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.bloodSugar.status)}
                    <span className="capitalize">
                      {report.vitals.bloodSugar.status}
                    </span>
                  </Badge>
                </div>
              </Card>
            </div>
          </div>

          {/* Physical Measurements */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Physical Measurements</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Scale className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">Weight</span>
                </div>
                <span className="text-2xl font-bold">
                  {report.vitals.weight.value} {report.vitals.weight.unit}
                </span>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Ruler className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">Height</span>
                </div>
                <span className="text-2xl font-bold">
                  {report.vitals.height.value} {report.vitals.height.unit}
                </span>
              </Card>

              <Card className="p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Activity className="h-5 w-5 text-gray-500" />
                  <span className="font-medium">BMI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold">
                    {report.vitals.bmi.value}
                  </span>
                  <Badge
                    className={`${getStatusColor(
                      report.vitals.bmi.status
                    )} flex items-center space-x-1`}
                  >
                    {getStatusIcon(report.vitals.bmi.status)}
                    <span className="capitalize">
                      {report.vitals.bmi.status}
                    </span>
                  </Badge>
                </div>
              </Card>
            </div>
          </div>

          {/* Additional Tests */}
          {report.additionalTests && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Additional Tests</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.additionalTests.ecg && (
                  <Card className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Heart className="h-5 w-5 text-red-500" />
                      <span className="font-medium">ECG</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm">
                        {report.additionalTests.ecg.result}
                      </p>
                      <Badge
                        className={`${getStatusColor(
                          report.additionalTests.ecg.status
                        )} flex items-center space-x-1 w-fit`}
                      >
                        {getStatusIcon(report.additionalTests.ecg.status)}
                        <span className="capitalize">
                          {report.additionalTests.ecg.status}
                        </span>
                      </Badge>
                      {report.additionalTests.ecg.notes && (
                        <p className="text-xs text-muted-foreground">
                          {report.additionalTests.ecg.notes}
                        </p>
                      )}
                    </div>
                  </Card>
                )}

                {report.additionalTests.xray && (
                  <Card className="p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText className="h-5 w-5 text-blue-500" />
                      <span className="font-medium">X-Ray</span>
                    </div>
                    <div className="space-y-2">
                      <p className="text-sm">
                        {report.additionalTests.xray.result}
                      </p>
                      <Badge
                        className={`${getStatusColor(
                          report.additionalTests.xray.status
                        )} flex items-center space-x-1 w-fit`}
                      >
                        {getStatusIcon(report.additionalTests.xray.status)}
                        <span className="capitalize">
                          {report.additionalTests.xray.status}
                        </span>
                      </Badge>
                      {report.additionalTests.xray.notes && (
                        <p className="text-xs text-muted-foreground">
                          {report.additionalTests.xray.notes}
                        </p>
                      )}
                    </div>
                  </Card>
                )}

                {report.additionalTests.bloodTest && (
                  <Card className="p-4 md:col-span-2">
                    <div className="flex items-center space-x-2 mb-2">
                      <Droplets className="h-5 w-5 text-red-500" />
                      <span className="font-medium">Blood Test</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Hemoglobin
                        </p>
                        <p className="font-semibold">
                          {report.additionalTests.bloodTest.hemoglobin} g/dL
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">WBC</p>
                        <p className="font-semibold">
                          {report.additionalTests.bloodTest.wbc.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">RBC</p>
                        <p className="font-semibold">
                          {report.additionalTests.bloodTest.rbc} M/μL
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">
                          Platelets
                        </p>
                        <p className="font-semibold">
                          {report.additionalTests.bloodTest.platelets.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <Badge
                        className={`${getStatusColor(
                          report.additionalTests.bloodTest.status
                        )} flex items-center space-x-1 w-fit`}
                      >
                        {getStatusIcon(report.additionalTests.bloodTest.status)}
                        <span className="capitalize">
                          {report.additionalTests.bloodTest.status}
                        </span>
                      </Badge>
                    </div>
                  </Card>
                )}
              </div>
            </div>
          )}

          {/* Recommendations */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recommendations</h3>
            <Card className="p-4">
              <ul className="space-y-2">
                {report.recommendations.map((recommendation, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-500 mt-1 flex-shrink-0" />
                    <span className="text-sm">{recommendation}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Doctor Notes */}
          {report.doctorNotes && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Doctor's Notes</h3>
              <Card className="p-4">
                <p className="text-sm">{report.doctorNotes}</p>
              </Card>
            </div>
          )}

          {/* Next Checkup */}
          {report.nextCheckupDate && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Next Checkup</h3>
              <Card className="p-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="font-medium">
                    {formatDate(report.nextCheckupDate)}
                  </span>
                </div>
              </Card>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default DHPReport;
