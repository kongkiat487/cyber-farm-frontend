"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { NotificationCategory, NotificationItem } from "@/type/farmType";
import { UserProfile } from "@/type/authType";
import { farmService } from "@/service/farmService";

export const CUSTOM_NOTIFICATIONS_STORAGE_KEY = "cyber_farm_custom_notifications";
const READ_IDS_STORAGE_KEY = "cyber_farm_notification_read_ids";
const DISMISSED_IDS_STORAGE_KEY = "cyber_farm_notification_dismissed_ids";
export const NOTIFICATIONS_UPDATED_EVENT = "cyber-farm:notifications-updated";

export type NotificationFilterTab = "all" | "unread" | NotificationCategory;

function readStoredUser(): UserProfile | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = window.localStorage.getItem("cyber_farm_user");
    return saved ? (JSON.parse(saved) as UserProfile) : null;
  } catch {
    return null;
  }
}

function readIdSet(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const saved = window.localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as string[]) : [];
  } catch {
    return [];
  }
}

function writeIdSet(key: string, ids: string[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export function pushCustomNotification(
  input: Omit<NotificationItem, "id" | "isRead"> & { id?: string }
) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(CUSTOM_NOTIFICATIONS_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as NotificationItem[]) : [];
    const created: NotificationItem = {
      ...input,
      id: input.id || `noti-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      isRead: false,
    };
    window.localStorage.setItem(
      CUSTOM_NOTIFICATIONS_STORAGE_KEY,
      JSON.stringify([created, ...existing])
    );
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export function useNotifications() {
  const [rawItems, setRawItems] = useState<NotificationItem[]>([]);
  const [readIds, setReadIds] = useState<string[]>(() => readIdSet(READ_IDS_STORAGE_KEY));
  const [dismissedIds, setDismissedIds] = useState<string[]>(() =>
    readIdSet(DISMISSED_IDS_STORAGE_KEY)
  );
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [filterTab, setFilterTab] = useState<NotificationFilterTab>("all");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const reload = useCallback(() => {
    const user = readStoredUser();
    farmService
      .getNotificationList(user)
      .then((list) => {
        setCurrentUser(user);
        setReadIds(readIdSet(READ_IDS_STORAGE_KEY));
        setDismissedIds(readIdSet(DISMISSED_IDS_STORAGE_KEY));
        setRawItems(list);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const initialUser = readStoredUser();
    farmService
      .getNotificationList(initialUser)
      .then((list) => {
        if (cancelled) return;
        setCurrentUser(initialUser);
        setReadIds(readIdSet(READ_IDS_STORAGE_KEY));
        setDismissedIds(readIdSet(DISMISSED_IDS_STORAGE_KEY));
        setRawItems(list);
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    const handleSync = () => reload();
    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      cancelled = true;
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [reload]);

  const notifications = useMemo<NotificationItem[]>(() => {
    return rawItems
      .filter((item) => !dismissedIds.includes(item.id))
      .map((item) => ({
        ...item,
        isRead: item.isRead || readIds.includes(item.id),
      }));
  }, [rawItems, readIds, dismissedIds]);

  const unreadCount = useMemo(
    () => notifications.filter((item) => !item.isRead).length,
    [notifications]
  );

  const filteredNotifications = useMemo(() => {
    if (filterTab === "all") return notifications;
    if (filterTab === "unread") return notifications.filter((item) => !item.isRead);
    return notifications.filter((item) => item.category === filterTab);
  }, [notifications, filterTab]);

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeIdSet(READ_IDS_STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
      return next;
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    const allIds = notifications.map((item) => item.id);
    setReadIds((prev) => {
      const merged = Array.from(new Set([...prev, ...allIds]));
      writeIdSet(READ_IDS_STORAGE_KEY, merged);
      window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
      return merged;
    });
  }, [notifications]);

  const dismissNotification = useCallback((id: string) => {
    setDismissedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      writeIdSet(DISMISSED_IDS_STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT));
      return next;
    });
  }, []);

  return {
    notifications,
    filteredNotifications,
    unreadCount,
    currentUser,
    isAuthenticated: Boolean(currentUser),
    filterTab,
    setFilterTab,
    isLoading,
    reload,
    markAsRead,
    markAllAsRead,
    dismissNotification,
  };
}
