import { useState, useEffect } from "react";
import { Card, Button, Input, Select } from "@/components/ui";
import { Save } from "lucide-react";
import { useToast } from "@/store/ToastContext";

const STORAGE_KEY = "haulpr_settings";

interface AppSettings {
  companyName: string;
  timezone: string;
  language: string;
  dateFormat: string;
  notifications: boolean;
  emailAlerts: boolean;
}

const defaults: AppSettings = {
  companyName: "ABC Vendors",
  timezone: "Asia/Kolkata",
  language: "en",
  dateFormat: "MMM DD, YYYY",
  notifications: true,
  emailAlerts: true,
};

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch {}
  return defaults;
}

export default function SettingsPage() {
  const { toast } = useToast();
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  useEffect(() => {
    setSettings(loadSettings());
  }, []);

  const handleSave = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    toast("Settings saved successfully", "success");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-text">Settings</h1>
        <p className="text-sm text-text-secondary">Manage your application preferences</p>
      </div>

      <Card>
        <h3 className="mb-4 font-semibold text-text">General Settings</h3>
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-text">Company Name</label>
            <Input
              value={settings.companyName}
              onChange={(e) => setSettings({ ...settings, companyName: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Timezone</label>
              <Select
                options={[
                  { label: "Asia/Kolkata (IST)", value: "Asia/Kolkata" },
                  { label: "America/New_York (EST)", value: "America/New_York" },
                  { label: "Europe/London (GMT)", value: "Europe/London" },
                ]}
                value={settings.timezone}
                onChange={(e) => setSettings({ ...settings, timezone: e.target.value })}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text">Language</label>
              <Select
                options={[
                  { label: "English", value: "en" },
                  { label: "Hindi", value: "hi" },
                  { label: "Telugu", value: "te" },
                ]}
                value={settings.language}
                onChange={(e) => setSettings({ ...settings, language: e.target.value })}
              />
            </div>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 font-semibold text-text">Notifications</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-text">Push Notifications</span>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => setSettings({ ...settings, notifications: e.target.checked })}
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
            />
          </label>
          <label className="flex items-center justify-between cursor-pointer">
            <span className="text-sm text-text">Email Alerts</span>
            <input
              type="checkbox"
              checked={settings.emailAlerts}
              onChange={(e) => setSettings({ ...settings, emailAlerts: e.target.checked })}
              className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
            />
          </label>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          <Save className="h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  );
}
