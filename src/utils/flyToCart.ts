export interface FlyToCartPayload {
  id: string;
  title: string;
  code?: string;
  imageUrl?: string;
  fromRect: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  toRect: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  onLand?: () => void;
}

export const CART_LANDED_EVENT = "cyber-farm-cart-landed";

type FlyListener = (payload: FlyToCartPayload) => void;
const flyListeners = new Set<FlyListener>();
let flySeq = 0;

export function subscribeFlyToCart(listener: FlyListener): () => void {
  flyListeners.add(listener);
  return () => {
    flyListeners.delete(listener);
  };
}

export function findCartTargetElement(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const targets = Array.from(
    document.querySelectorAll<HTMLElement>('[data-cart-target="true"]')
  );
  return (
    targets.find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }) || null
  );
}

export function triggerFlyToCart(options: {
  sourceEl?: HTMLElement | null;
  title: string;
  code?: string;
  imageUrl?: string;
  onLand?: () => void;
}): boolean {
  if (typeof window === "undefined") {
    options.onLand?.();
    return false;
  }

  const prefersReducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const targetEl = findCartTargetElement();

  if (prefersReducedMotion || !options.sourceEl || !targetEl || flyListeners.size === 0) {
    window.dispatchEvent(new Event(CART_LANDED_EVENT));
    options.onLand?.();
    return false;
  }

  const from = options.sourceEl.getBoundingClientRect();
  const to = targetEl.getBoundingClientRect();

  if (from.width === 0 || to.width === 0) {
    window.dispatchEvent(new Event(CART_LANDED_EVENT));
    options.onLand?.();
    return false;
  }

  flySeq += 1;
  const payload: FlyToCartPayload = {
    id: `fly-${Date.now()}-${flySeq}`,
    title: options.title,
    code: options.code,
    imageUrl: options.imageUrl,
    fromRect: {
      left: from.left,
      top: from.top,
      width: from.width,
      height: from.height,
    },
    toRect: {
      left: to.left,
      top: to.top,
      width: to.width,
      height: to.height,
    },
    onLand: options.onLand,
  };

  flyListeners.forEach((listener) => listener(payload));
  return true;
}
