import { LoginCredentials, RegisterFormData, UserProfile } from "@/type/authType";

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

  async register(data: RegisterFormData): Promise<UserProfile> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (!data.fullName || !data.phone || !data.password) {
      throw new Error("กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน");
    }

    if (data.phone.length < 9) {
      throw new Error("กรุณากรอกเบอร์โทรศัพท์ที่ถูกต้อง (อย่างน้อย 9-10 หลัก)");
    }

    if (data.password.length < 6) {
      throw new Error("รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร");
    }

    if (data.password !== data.confirmPassword) {
      throw new Error("รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน");
    }

    if (!data.acceptTerms) {
      throw new Error("กรุณากดยอมรับเงื่อนไขและนโยบายความเป็นส่วนตัว");
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const memberCode = data.accountType === "breeder" ? `CF-BRD${randomSuffix}` : `CF-VIP${randomSuffix}`;

    return {
      id: `usr-${Date.now()}`,
      name: data.fullName,
      role: data.accountType,
      memberCode,
      phone: data.phone,
      farmName: data.farmName,
      vipTier: data.accountType === "breeder" ? "platinum" : "gold",
    };
  },

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
  },
};
