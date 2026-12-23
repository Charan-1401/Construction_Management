import { useState } from "react";
import { Card, Button, Input } from "@/components/ui";
import { Mail, Phone, Camera, Save, Lock } from "lucide-react";
import { useAuth } from "@/store/AuthContext";
import { useUpdateProfile, useChangePassword } from "@/api/hooks";
import { useToast } from "@/store/ToastContext";

export default function ProfilePage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const updateProfile = useUpdateProfile();
  const changePassword = useChangePassword();

  const [profile, setProfile] = useState({
    firstName: user?.first_name || "",
    lastName: user?.last_name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });

  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  const handleSaveProfile = () => {
    if (!user) return;
    updateProfile.mutate(
      {
        id: user.id,
        first_name: profile.firstName,
        last_name: profile.lastName,
        email: profile.email,
        phone: profile.phone,
      },
      {
        onSuccess: () => toast("Profile updated successfully", "success"),
        onError: () => toast("Failed to update profile", "error"),
      }
    );
  };

  const handleChangePassword = () => {
    if (!user) return;
    if (!passwords.current || !passwords.newPass) {
      toast("Please fill in all password fields", "error");
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      toast("New passwords do not match", "error");
      return;
    }
    changePassword.mutate(
      { id: user.id, old_password: passwords.current, new_password: passwords.newPass },
      {
        onSuccess: () => {
          toast("Password changed successfully", "success");
          setPasswords({ current: "", newPass: "", confirm: "" });
        },
        onError: () => toast("Failed to change password. Check your current password.", "error"),
      }
    );
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-text">Profile</h1>
        <p className="text-sm text-text-secondary">Manage your personal information</p>
      </div>

      <Card>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white">
              {profile.firstName[0]}{profile.lastName[0]}
            </div>
            <button className="absolute bottom-0 right-0 rounded-full bg-white p-1.5 shadow-md text-text-secondary hover:text-primary transition-colors">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div>
            <h2 className="text-xl font-bold text-text">{profile.firstName} {profile.lastName}</h2>
            <p className="text-sm text-text-secondary capitalize">{user?.role}</p>
            <p className="text-sm text-text-secondary">{user?.organization?.name}</p>
          </div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 font-semibold text-text">Personal Information</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div><label className="mb-1.5 block text-sm font-medium text-text">First Name</label><Input value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} /></div>
            <div><label className="mb-1.5 block text-sm font-medium text-text">Last Name</label><Input value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} /></div>
          </div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">Email</label><Input icon={<Mail className="h-4 w-4" />} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">Phone</label><Input icon={<Phone className="h-4 w-4" />} value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></div>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 font-semibold text-text">Change Password</h3>
        <div className="space-y-4">
          <div><label className="mb-1.5 block text-sm font-medium text-text">Current Password</label><Input type="password" placeholder="Enter current password" icon={<Lock className="h-4 w-4" />} value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">New Password</label><Input type="password" placeholder="Enter new password" icon={<Lock className="h-4 w-4" />} value={passwords.newPass} onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })} /></div>
          <div><label className="mb-1.5 block text-sm font-medium text-text">Confirm Password</label><Input type="password" placeholder="Confirm new password" icon={<Lock className="h-4 w-4" />} value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} /></div>
        </div>
      </Card>

      <div className="flex justify-end gap-3">
        <Button variant="outline" onClick={handleChangePassword} disabled={changePassword.isPending}>
          <Lock className="h-4 w-4" /> Change Password
        </Button>
        <Button onClick={handleSaveProfile} disabled={updateProfile.isPending}>
          <Save className="h-4 w-4" /> Save Profile
        </Button>
      </div>
    </div>
  );
}
