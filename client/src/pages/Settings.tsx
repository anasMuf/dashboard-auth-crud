import { useState }                                                  from "react";
import { Save, Monitor }                                             from "lucide-react";
import type { LucideIcon }                                           from "lucide-react";
import { Button }                                                    from "@/components/ui/button";
import { Input }                                                     from "@/components/ui/input";
import { Label }                                                     from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast }                                                     from "sonner";

export function Settings() {
  const [systemSettings, setSystemSettings] = useState({
    siteName: "Dashboard App",
    siteDescription: "A modern dashboard application",
    maintenanceMode: false,
    registrationEnabled: true,
    maxUsers: "1000",
    backupFrequency: "daily"
  });


  const handleSystemSave = () => {
    // Simulate API call
    setTimeout(() => {
      toast.success("System configuration updated successfully!");
    }, 1000);
  };

  const SettingCard = ({ 
    icon: Icon, 
    title, 
    description, 
    children 
  }: { 
    icon: LucideIcon; 
    title: string; 
    description: string; 
    children: React.ReactNode;
  }) => (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <Icon className="h-5 w-5 text-blue-600" />
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Configuration</h1>
        <p className="text-gray-600">Manage system settings, security, and database configurations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Configuration */}
        <SettingCard
          icon={Monitor}
          title="System Configuration"
          description="Configure general system settings and preferences"
        >
          <div className="space-y-4">
            <div>
              <Label htmlFor="siteName">Site Name</Label>
              <Input
                id="siteName"
                value={systemSettings.siteName}
                onChange={(e) => setSystemSettings({ ...systemSettings, siteName: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="siteDescription">Site Description</Label>
              <Input
                id="siteDescription"
                value={systemSettings.siteDescription}
                onChange={(e) => setSystemSettings({ ...systemSettings, siteDescription: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="maxUsers">Maximum Users</Label>
              <Input
                id="maxUsers"
                type="number"
                value={systemSettings.maxUsers}
                onChange={(e) => setSystemSettings({ ...systemSettings, maxUsers: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="backupFrequency">Backup Frequency</Label>
              <select
                id="backupFrequency"
                value={systemSettings.backupFrequency}
                onChange={(e) => setSystemSettings({ ...systemSettings, backupFrequency: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Maintenance Mode</Label>
                  <p className="text-xs text-gray-500">Temporarily disable user access</p>
                </div>
                <Button
                  variant={systemSettings.maintenanceMode ? "destructive" : "outline"}
                  size="sm"
                  onClick={() => setSystemSettings({ 
                    ...systemSettings, 
                    maintenanceMode: !systemSettings.maintenanceMode 
                  })}
                >
                  {systemSettings.maintenanceMode ? "ON" : "OFF"}
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">User Registration</Label>
                  <p className="text-xs text-gray-500">Allow new user registrations</p>
                </div>
                <Button
                  variant={systemSettings.registrationEnabled ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSystemSettings({ 
                    ...systemSettings, 
                    registrationEnabled: !systemSettings.registrationEnabled 
                  })}
                >
                  {systemSettings.registrationEnabled ? "Enabled" : "Disabled"}
                </Button>
              </div>
            </div>

            <Button onClick={handleSystemSave} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Save System Settings
            </Button>
          </div>
        </SettingCard>
      </div>
    </div>
  );
}
