export type ToastVariant = "success" | "info" | "warning" | "error";

export interface ToastItem {
  id: string;
  title?: string;
  message: string;
  variant: ToastVariant;
}

export interface ToastOptions {
  title?: string;
  variant?: ToastVariant;
  duration?: number;
}

type ToastListener = (items: ToastItem[]) => void;

let currentToasts: ToastItem[] = [];
const listeners = new Set<ToastListener>();
let toastSeq = 0;

function notifyListeners() {
  const snapshot = [...currentToasts];
  listeners.forEach((listener) => listener(snapshot));
}

export function dismissToast(id: string) {
  currentToasts = currentToasts.filter((item) => item.id !== id);
  notifyListeners();
}

export function showToast(message: string, options?: ToastOptions) {
  toastSeq += 1;
  const id = `toast-${Date.now()}-${toastSeq}`;
  const variant = options?.variant ?? "success";
  const duration = options?.duration ?? 3200;

  currentToasts = [
    ...currentToasts.slice(-3),
    {
      id,
      title: options?.title,
      message,
      variant,
    },
  ];
  notifyListeners();

  if (typeof window !== "undefined" && duration > 0) {
    window.setTimeout(() => {
      dismissToast(id);
    }, duration);
  }

  return id;
}

export function subscribeToasts(listener: ToastListener): () => void {
  listeners.add(listener);
  listener([...currentToasts]);
  return () => {
    listeners.delete(listener);
  };
}

export const toast = {
  success: (message: string, title?: string) =>
    showToast(message, { title: title ?? "สำเร็จ", variant: "success" }),
  info: (message: string, title?: string) =>
    showToast(message, { title, variant: "info" }),
  warning: (message: string, title?: string) =>
    showToast(message, { title, variant: "warning" }),
  error: (message: string, title?: string) =>
    showToast(message, { title: title ?? "แจ้งเตือน", variant: "error" }),
  dismiss: dismissToast,
};
