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
import { Label } from "@/components/ui/label";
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
  Package,
  Plus,
  Minus,
  Search,
  Edit,
  AlertTriangle,
  CheckCircle,
  Pill,
  LogOut,
  RefreshCw,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import {
  PharmacyStock,
  Medicine,
  mockMedicines,
  mockPharmacies,
  STORAGE_KEYS,
  saveToStorage,
  getFromStorage,
} from "@/data/mockData";

const PharmacyDashboard = () => {
  const { currentUser, isLoading: isAuthLoading, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { t } = useLanguage();

  const [pharmacyStock, setPharmacyStock] = useState<PharmacyStock[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isAuthLoading) return;
    if (!currentUser || currentUser.role !== "pharmacy") {
      navigate("/login");
      return;
    }
    loadStock();
  }, [currentUser, isAuthLoading, navigate]);

  const loadStock = () => {
    setIsLoading(true);

    // Get stock data from localStorage
    const allStock = getFromStorage(STORAGE_KEYS.PHARMACY_STOCK) || [];
    const pharmacyId = currentUser?.pharmacyId;

    if (pharmacyId) {
      const myStock = allStock.filter(
        (stock: PharmacyStock) => stock.pharmacyId === pharmacyId
      );
      setPharmacyStock(myStock);
    }

    setTimeout(() => setIsLoading(false), 500);
  };

  const updateStock = (medicineId: string, newQuantity: number) => {
    if (newQuantity < 0) return;

    const pharmacyId = currentUser?.pharmacyId;
    if (!pharmacyId) return;

    // Update local state
    const updatedStock = pharmacyStock.map((stock) =>
      stock.medicineId === medicineId
        ? {
            ...stock,
            quantity: newQuantity,
            lastUpdated: new Date().toISOString().split("T")[0],
          }
        : stock
    );
    setPharmacyStock(updatedStock);

    // Update in localStorage
    const allStock = getFromStorage(STORAGE_KEYS.PHARMACY_STOCK) || [];
    const newAllStock = allStock.map((stock: PharmacyStock) =>
      stock.pharmacyId === pharmacyId && stock.medicineId === medicineId
        ? {
            ...stock,
            quantity: newQuantity,
            lastUpdated: new Date().toISOString().split("T")[0],
          }
        : stock
    );
    saveToStorage(STORAGE_KEYS.PHARMACY_STOCK, newAllStock);

    toast({
      title: "Stock Updated",
      description: `Medicine stock updated successfully`,
    });
  };

  const getMedicineDetails = (medicineId: string) => {
    return mockMedicines.find((med) => med.id === medicineId);
  };

  const getPharmacyDetails = () => {
    return mockPharmacies.find(
      (pharmacy) => pharmacy.id === currentUser?.pharmacyId
    );
  };

  const filteredStock = pharmacyStock.filter((stock) => {
    const medicine = getMedicineDetails(stock.medicineId);
    if (!medicine) return false;

    const searchLower = searchTerm.toLowerCase();
    return (
      medicine.name.toLowerCase().includes(searchLower) ||
      medicine.salt.toLowerCase().includes(searchLower) ||
      medicine.manufacturer.toLowerCase().includes(searchLower)
    );
  });

  const lowStockItems = pharmacyStock.filter((stock) => stock.quantity <= 10);
  const outOfStockItems = pharmacyStock.filter((stock) => stock.quantity === 0);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const pharmacyDetails = getPharmacyDetails();

  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />
      {/* Header */}
      <header className="bg-card border-b shadow-soft">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Pill className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold gradient-text">Arogya Nabha</h1>
              <p className="text-sm text-muted-foreground">Pharmacy Portal</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Badge variant="outline" className="flex items-center space-x-2">
              <Package className="h-4 w-4" />
              <span>{pharmacyDetails?.name || currentUser?.name}</span>
            </Badge>
            <Badge variant="secondary">
              {pharmacyDetails?.type === "hospital"
                ? "Hospital Pharmacy"
                : "Retail Pharmacy"}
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
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Total Medicines
                  </p>
                  <p className="text-2xl font-bold">{pharmacyStock.length}</p>
                </div>
                <Package className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    In Stock
                  </p>
                  <p className="text-2xl font-bold text-success">
                    {pharmacyStock.filter((s) => s.quantity > 0).length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Low Stock
                  </p>
                  <p className="text-2xl font-bold text-warning">
                    {lowStockItems.length}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-medical">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    Out of Stock
                  </p>
                  <p className="text-2xl font-bold text-destructive">
                    {outOfStockItems.length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="inventory" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger
              value="inventory"
              className="flex items-center space-x-2"
            >
              <Package className="h-4 w-4" />
              <span>{t("inventory_tab")}</span>
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4" />
              <span>
                {t("alerts_tab")} (
                {lowStockItems.length + outOfStockItems.length})
              </span>
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="flex items-center space-x-2"
            >
              <TrendingUp className="h-4 w-4" />
              <span>{t("analytics_tab")}</span>
            </TabsTrigger>
          </TabsList>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="space-y-6">
            <Card className="card-medical">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Medicine Inventory</CardTitle>
                    <CardDescription>
                      Manage your pharmacy stock levels and update quantities
                    </CardDescription>
                  </div>
                  <Button
                    onClick={loadStock}
                    variant="outline"
                    className="flex items-center space-x-2"
                    disabled={isLoading}
                  >
                    <RefreshCw
                      className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
                    />
                    <span>Refresh</span>
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Search */}
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search medicines by name, salt, or manufacturer..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 input-medical"
                    />
                  </div>
                </div>

                {/* Stock List */}
                <div className="space-y-4">
                  {filteredStock.length > 0 ? (
                    filteredStock.map((stock) => {
                      const medicine = getMedicineDetails(stock.medicineId);
                      if (!medicine) return null;

                      return (
                        <Card
                          key={stock.medicineId}
                          className="border-l-4 border-l-primary"
                        >
                          <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                              <div className="space-y-1">
                                <h4 className="font-semibold">
                                  {medicine.name}
                                </h4>
                                <p className="text-sm text-muted-foreground">
                                  {medicine.salt} • {medicine.manufacturer} • ₹
                                  {medicine.price}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  Last updated: {stock.lastUpdated}
                                </p>
                              </div>

                              <div className="flex items-center space-x-4">
                                <div className="text-right">
                                  <Badge
                                    className={
                                      stock.quantity === 0
                                        ? "bg-destructive text-destructive-foreground"
                                        : stock.quantity <= 10
                                        ? "bg-warning text-warning-foreground"
                                        : "status-available"
                                    }
                                  >
                                    {stock.quantity} in stock
                                  </Badge>
                                </div>

                                <div className="flex items-center space-x-2">
                                  <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() =>
                                      updateStock(
                                        stock.medicineId,
                                        stock.quantity - 1
                                      )
                                    }
                                    disabled={stock.quantity === 0}
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>

                                  <Input
                                    type="number"
                                    value={stock.quantity}
                                    onChange={(e) => {
                                      const newQuantity =
                                        parseInt(e.target.value) || 0;
                                      updateStock(
                                        stock.medicineId,
                                        newQuantity
                                      );
                                    }}
                                    className="w-20 text-center"
                                    min="0"
                                  />

                                  <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() =>
                                      updateStock(
                                        stock.medicineId,
                                        stock.quantity + 1
                                      )
                                    }
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  ) : (
                    <div className="text-center py-8">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        {searchTerm
                          ? "No medicines found matching your search"
                          : "No inventory data available"}
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" className="space-y-6">
            <div className="grid gap-6">
              {/* Out of Stock */}
              {outOfStockItems.length > 0 && (
                <Card className="card-medical border-l-4 border-l-destructive">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-destructive">
                      <AlertTriangle className="h-5 w-5" />
                      <span>Out of Stock ({outOfStockItems.length})</span>
                    </CardTitle>
                    <CardDescription>
                      These medicines are completely out of stock and need
                      immediate restocking
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {outOfStockItems.map((stock) => {
                      const medicine = getMedicineDetails(stock.medicineId);
                      if (!medicine) return null;

                      return (
                        <div
                          key={stock.medicineId}
                          className="flex justify-between items-center p-3 bg-destructive/5 rounded-lg"
                        >
                          <div>
                            <h4 className="font-medium">{medicine.name}</h4>
                            <p className="text-sm text-muted-foreground">
                              {medicine.salt}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className="btn-medical-primary"
                            onClick={() => updateStock(stock.medicineId, 50)}
                          >
                            Restock
                          </Button>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>
              )}

              {/* Low Stock */}
              {lowStockItems.filter((item) => item.quantity > 0).length > 0 && (
                <Card className="card-medical border-l-4 border-l-warning">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2 text-warning">
                      <TrendingDown className="h-5 w-5" />
                      <span>
                        Low Stock (
                        {
                          lowStockItems.filter((item) => item.quantity > 0)
                            .length
                        }
                        )
                      </span>
                    </CardTitle>
                    <CardDescription>
                      These medicines are running low and should be restocked
                      soon
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {lowStockItems
                      .filter((item) => item.quantity > 0)
                      .map((stock) => {
                        const medicine = getMedicineDetails(stock.medicineId);
                        if (!medicine) return null;

                        return (
                          <div
                            key={stock.medicineId}
                            className="flex justify-between items-center p-3 bg-warning/5 rounded-lg"
                          >
                            <div>
                              <h4 className="font-medium">{medicine.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {medicine.salt}
                              </p>
                              <Badge variant="outline" className="mt-1">
                                {stock.quantity} remaining
                              </Badge>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                updateStock(
                                  stock.medicineId,
                                  stock.quantity + 50
                                )
                              }
                            >
                              Add Stock
                            </Button>
                          </div>
                        );
                      })}
                  </CardContent>
                </Card>
              )}

              {lowStockItems.length === 0 && outOfStockItems.length === 0 && (
                <Card className="card-medical">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-success mb-2">
                      All Good!
                    </h3>
                    <p className="text-muted-foreground">
                      No stock alerts at this time. All medicines are adequately
                      stocked.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-6">
              <Card className="card-medical">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-primary" />
                    <span>Stock Analytics</span>
                  </CardTitle>
                  <CardDescription>
                    Overview of your pharmacy's inventory health
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-success/10 rounded-lg">
                      <h4 className="text-2xl font-bold text-success">
                        {Math.round(
                          (pharmacyStock.filter((s) => s.quantity > 10).length /
                            pharmacyStock.length) *
                            100
                        )}
                        %
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Well Stocked
                      </p>
                    </div>
                    <div className="text-center p-4 bg-warning/10 rounded-lg">
                      <h4 className="text-2xl font-bold text-warning">
                        {Math.round(
                          (lowStockItems.length / pharmacyStock.length) * 100
                        )}
                        %
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Needs Attention
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h5 className="font-semibold">Top Stocked Medicines</h5>
                    {pharmacyStock
                      .sort((a, b) => b.quantity - a.quantity)
                      .slice(0, 5)
                      .map((stock) => {
                        const medicine = getMedicineDetails(stock.medicineId);
                        if (!medicine) return null;

                        return (
                          <div
                            key={stock.medicineId}
                            className="flex justify-between items-center p-3 bg-muted rounded-lg"
                          >
                            <div>
                              <h6 className="font-medium">{medicine.name}</h6>
                              <p className="text-sm text-muted-foreground">
                                {medicine.manufacturer}
                              </p>
                            </div>
                            <Badge className="status-available">
                              {stock.quantity} units
                            </Badge>
                          </div>
                        );
                      })}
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

export default PharmacyDashboard;
