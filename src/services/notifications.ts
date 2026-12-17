import { apiRequest } from "@/lib/api";
import type { Page } from "@/types/profile";
import type { AppNotification, Counts } from "@/types/notification";

const AUTH = { auth: true } as const;

export const listNotifications = (page = 0, size = 20) =>
  apiRequest<Page<AppNotification>>(
    `/api/notifications?page=${page}&size=${size}`,
    {},
    AUTH,
  );

export const getCounts = () =>
  apiRequest<Counts>("/api/notifications/counts", {}, AUTH);

export const markNotificationRead = (id: number) =>
  apiRequest<Counts>(`/api/notifications/${id}/read`, { method: "POST" }, AUTH);

export const markAllNotificationsRead = () =>
  apiRequest<Counts>("/api/notifications/read-all", { method: "POST" }, AUTH);
