import { LoginCredentials, RegisterFormData, UserProfile } from "@/type/authType";

// Mock member profile for testing
const MOCK_MEMBER: UserProfile = {
  id: "usr-member-1",
  name: "สมาชิก Cyber Gamecock",
  role: "member",
  memberCode: "CF-MEM99",
  phone: "086-777-7777",
  vipTier: "regular",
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

    return {
      ...MOCK_MEMBER,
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
    const memberCode = `CF-MEM${randomSuffix}`;

    return {
      id: `usr-${Date.now()}`,
      name: data.fullName,
      role: "member",
      memberCode,
      phone: data.phone,
      farmName: data.farmName,
      vipTier: "regular",
    };
  },

  async logout(): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
  },
};
