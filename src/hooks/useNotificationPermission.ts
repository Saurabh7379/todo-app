import { useCallback, useEffect, useState } from "react";
import { getBrowserNotificationPermission, requestNotificationPermissionIfNeeded, supportsNotifications } from "../lib/notifications";

export function useNotificationPermission() {
  const [permission, setPermission] = useState<NotificationPermission>(() => {
    if (!supportsNotifications()) return "denied";
    return getBrowserNotificationPermission();
  });

  useEffect(() => {
    if (!supportsNotifications()) return;
    setPermission(getBrowserNotificationPermission());
  }, []);

  const requestPermissionIfNeeded = useCallback(async () => {
    const result = await requestNotificationPermissionIfNeeded();
    if (result) setPermission(result);
    return result;
  }, []);

  return { permission, requestPermissionIfNeeded };
}

