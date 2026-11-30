import { LoginCredentials, UserProfile } from "@/type/authType";

// Mock user profiles for testing
const MOCK_USERS: Record<string, UserProfile> = {
  admin: {
    id: "usr-admin-1",
    name: "เจ้าของฟาร์ม (Admin)",
    role: "admin",
    memberCode: "CF-ADM01",
    phone: "089-999-9999",
    vipTier: "platinum",
  },
  breeder: {
    id: "usr-breeder-1",
    name: "สายบรีดเดอร์เงินล้าน",
    role: "breeder",
    memberCode: "CF-BRD88",
    phone: "081-888-8888",
    vipTier: "gold",
  },
  buyer: {
    id: "usr-buyer-1",
    name: "คุณสมชาย นักชนไก่ VIP",
    role: "buyer",
    memberCode: "CF-VIP99",
    phone: "086-777-7777",
    vipTier: "gold",
  },
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<UserProfile> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (!credentials.identifier || !credentials.password) {
      throw new Error("กรุณากรอกเบอร์โทร/รหัสสมาชิก และรหัสผ่าน");
    }

    if (credentials.password.length < 4) {
      throw new Error("รหัสผ่านต้องมีความยาวอย่างน้อย 4 ตัวอักษร");
    }

    // Quick demo switch based on credentials
    const trimmed = credentials.identifier.trim().toLowerCase();
    if (trimmed.includes("admin")) {
      return MOCK_USERS.admin;
    } else if (trimmed.includes("breeder")) {
      return MOCK_USERS.breeder;
    }

    // Default regular buyer login
    return {
      ...MOCK_USERS.buyer,
      phone: credentials.identifier,
    };
  },

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
  },
};
