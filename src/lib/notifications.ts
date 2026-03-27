const NOTIF_REQUESTED_KEY = "todo-mobile.notifications.requested.v1";

export function supportsNotifications() {
  return typeof window !== "undefined" && "Notification" in window;
}

export function getBrowserNotificationPermission(): NotificationPermission {
  if (!supportsNotifications()) return "denied";
  return Notification.permission;
}

export async function requestNotificationPermissionIfNeeded(): Promise<NotificationPermission | null> {
  if (!supportsNotifications()) return null;

  let requested = false;
  try {
    requested = localStorage.getItem(NOTIF_REQUESTED_KEY) === "true";
  } catch {
    // ignore
  }
  if (requested) return Notification.permission;

  // We mark requested even if the user denies, so we don't spam.
  try {
    localStorage.setItem(NOTIF_REQUESTED_KEY, "true");
  } catch {
    // ignore
  }

  try {
    const result = await Notification.requestPermission();
    return result;
  } catch {
    return "denied";
  }
}

