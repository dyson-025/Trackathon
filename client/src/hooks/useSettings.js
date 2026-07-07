import { useEffect, useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function useSettings() {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const fetchProfile = async () => {
    try {
      setLoading(true);

      const res = await api.get("/settings/profile");

      setUser(res.data.user);
    } catch (err) {
      console.error(err);

      toast.error("Failed to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (name, email) => {
    try {
      setSaving(true);

      const res = await api.put("/settings/profile", {
        name,
        email,
      });

      setUser(res.data.user);

      toast.success(res.data.message);

      return true;
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || "Failed to update profile.");

      return false;
    } finally {
      setSaving(false);
    }
  };

  const updatePassword = async (currentPassword, newPassword) => {
    try {
      setSaving(true);

      const res = await api.put("/settings/password", {
        currentPassword,
        newPassword,
      });

      toast.success(res.data.message);

      return true;
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || "Failed to update password.");

      return false;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return {
    user,
    setUser,
    loading,
    saving,
    fetchProfile,
    updateProfile,
    updatePassword,
  };
}
