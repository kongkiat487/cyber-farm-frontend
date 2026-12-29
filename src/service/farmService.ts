import {
  ChickenProduct,
  EggProduct,
  MedicalProduct,
  AuctionCardItem,
  TrackingOrder,
  LiveStreamItem,
  LiveTicketPass,
  ReceiptOrder,
  NotificationItem,
} from "@/type/farmType";
import { UserProfile } from "@/type/authType";

// Mock Data Source - Data Access Layer
const mockChickens: ChickenProduct[] = [
  {
    id: "chk-881",
    code: "#CF-881",
    name: "เจ้าพายุสายฟ้า",
    fightStyle: "ม้าล่อสปีด แข้งหน้าถี่",
    price: 35000,
    originalPrice: 40000,
    imageUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80",
    weight: "2.70 กก.",
    age: "10 เดือน",
    bloodline: "พม่ารำวงลูกผสม",
    winStats: "ชนะ 3 ไฟต์บ่อนมาตรฐาน",
    status: "reserved",
  },
  {
    id: "chk-101",
    code: "CF-101",
    name: "เจ้าเสือดำ แข้งหน้าถี่ ปากไว",
    fightStyle: "ม้าล่อรำวง + เหลี่ยมชนจัด",
    price: 35000,
    originalPrice: 42000,
    imageUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80",
    weight: "2.85 กก.",
    age: "11 เดือน",
    bloodline: "ยอดมงคล + ม้าสีหมอก",
    winStats: "ชนะ 2 ไฟต์บ่อนมาตรฐาน",
    status: "available",
  },
  {
    id: "chk-102",
    code: "CF-102",
    name: "เจ้าหยกเพชร ลีลาพริ้ว สาดแข้งคม",
    fightStyle: "พม่าลูกผสม เชิงบนชัดเจน",
    price: 28000,
    imageUrl: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=600&q=80",
    weight: "2.70 กก.",
    age: "10 เดือน",
    bloodline: "หยกคีรีแท้ 100%",
    winStats: "เตะเป้าผ่านเกณฑ์เกรด A",
    status: "available",
  },
  {
    id: "chk-103",
    code: "CF-103",
    name: "เจ้าสายฟ้า กัดเจ็บ แทงลึก",
    fightStyle: "ป่าก๋อยพัฒนา ตีตัวหัก",
    price: 45000,
    imageUrl: "https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=600&q=80",
    weight: "2.95 กก.",
    age: "13 เดือน",
    bloodline: "ก๋อยเพชรดำ + เทพลีลา",
    winStats: "ชนะ 3 ไฟต์ (ติดจอง)",
    status: "reserved",
  },
  {
    id: "chk-104",
    code: "CF-104",
    name: "เจ้ามรกต เชิงสนิท มุดมัดทุบหลัง",
    fightStyle: "ป่าก๋อยร้อย เข้าปีกทุบตัว",
    price: 32000,
    originalPrice: 36000,
    imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80",
    weight: "2.80 กก.",
    age: "12 เดือน",
    bloodline: "ก๋อยเงินล้าน + ทองคำ",
    winStats: "ชนะ 1 ไฟต์ (อัน 2)",
    status: "available",
  },
  {
    id: "chk-105",
    code: "CF-105",
    name: "เจ้าขุนแผน พม่าจอมลีลา แข้งเปล่าคม",
    fightStyle: "พม่าม้าล่อยาว วิ่งสาดแข้ง",
    price: 25000,
    imageUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80",
    weight: "2.65 กก.",
    age: "9 เดือน",
    bloodline: "เทาแสนล้าน + พญาครุฑ",
    winStats: "คัดผ่านเตะเป้า 3 ยก",
    status: "available",
  },
];

const mockEggs: EggProduct[] = [
  {
    id: "egg-01",
    code: "PAIR-YOK-99",
    pairName: "คู่ผสมเงินล้าน: พ่อหยกคีรี X แม่กุหลาบทอง",
    fatherBloodline: "เจ้าหยกคีรี (ยอดสถิติแชมป์)",
    motherBloodline: "แม่กุหลาบทอง (ธิดามังกรขาว)",
    pricePerEgg: 3500,
    tier: "Tier VIP",
    guaranteeRate: "85%",
    availableCount: 4,
    imageUrl: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "egg-02",
    code: "PAIR-MONG-02",
    pairName: "คู่ผสมเกรดเพาะ: พ่อยอดมงคล X แม่แสงจันทร์",
    fatherBloodline: "เจ้ายอดมงคล (แชมป์เทิดไท)",
    motherBloodline: "แม่แสงจันทร์ (สายม้าสีหมอก)",
    pricePerEgg: 2200,
    tier: "Tier 1",
    guaranteeRate: "80%",
    availableCount: 8,
    imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "egg-03",
    code: "PAIR-KOY-05",
    pairName: "คู่ผสมก๋อยท็อป: พ่อก๋อยเพชรดำ X แม่ทองพันชั่ง",
    fatherBloodline: "ก๋อยเพชรดำ (สายตีหลังหัก)",
    motherBloodline: "แม่ทองพันชั่ง (จ่ายลูกเบอร์แข้งจัด)",
    pricePerEgg: 1800,
    tier: "Tier 2",
    guaranteeRate: "75%",
    availableCount: 6,
    imageUrl: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "egg-04",
    code: "PAIR-STORM-88",
    pairName: "คู่ผสมแชมป์: พ่อพายุสายฟ้า X แม่มณีนิล",
    fatherBloodline: "เจ้าพายุสายฟ้า (#CF-881 แชมป์ 3 ไฟต์)",
    motherBloodline: "แม่มณีนิล (สายพม่ารำวงแท้)",
    pricePerEgg: 4200,
    tier: "Tier VIP",
    guaranteeRate: "90%",
    availableCount: 3,
    imageUrl: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80",
  },
];

const mockMedicals: MedicalProduct[] = [
  {
    id: "med-01",
    name: "สมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ (Cyber Power)",
    category: "บำรุงกำลัง",
    price: 450,
    rating: 4.9,
    soldCount: 1240,
    description: "บำรุงเลือด กำลังบินไม่ตก ฟื้นตัวเร็วหลังฝึกซ้อม",
    usageGuide: "ป้อนครั้งละ 1-2 เม็ด เช้า-เย็น ต่อเนื่อง 7-14 วันก่อนออกชน",
    packageSize: "กระปุก 100 เม็ด",
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "med-02",
    name: "สเปรย์ห้ามเลือด & สมานแผลสด สูตรนาโนแคร์",
    category: "รักษาแผล",
    price: 320,
    rating: 4.8,
    soldCount: 850,
    description: "แห้งไว ไม่แสบ ฆ่าเชื้อแบคทีเรีย ป้องกันการอักเสบ",
    usageGuide: "ฉีดพ่นบริเวณแผลทันทีหลังทำความสะอาด เช้า-เย็น",
    packageSize: "ขวดสเปรย์ 60 ml.",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "med-03",
    name: "นวมครอบเดือยอย่างดี หนังแท้เกรดฟาร์มแข่ง",
    category: "อุปกรณ์ฝึกซ้อม",
    price: 290,
    rating: 4.9,
    soldCount: 2100,
    description: "ซับแรงกระแทกได้ยอดเยี่ยม ไม่ทำให้คู่ซ้อมบาดเจ็บ",
    usageGuide: "สวมครอบเดือยและพันเทปให้กระชับก่อนลงนวมซ้อม",
    packageSize: "1 คู่ (ซ้าย-ขวา)",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "med-04",
    name: "วิตามินเข้มข้น แคลเซียมเสริมสร้างกระดูกและเดือย",
    category: "วิตามิน",
    price: 390,
    rating: 4.7,
    soldCount: 920,
    description: "สร้างความแข็งแกร่งของกระดูกแข้งและปากเดือย",
    usageGuide: "ผสมน้ำดื่ม 2 หยด หรือป้อนโดยตรง 3 ครั้ง/สัปดาห์",
    packageSize: "ขวด 120 ml.",
    imageUrl: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "med-05",
    name: "ยาหยอดตาสูตรฟาร์ม ลดอาการตาอักเสบ-ตาปิด",
    category: "รักษาแผล",
    price: 240,
    rating: 4.9,
    soldCount: 1580,
    description: "ช่วยลดอาการบวมแดง ขับน้ำตาและฟื้นฟูดวงตาหลังชน",
    usageGuide: "หยอดข้างละ 1-2 หยด วันละ 2 เวลา",
    packageSize: "ขวดหยด 15 ml.",
    imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "med-06",
    name: "สังเวียนฝึกซ้อมพับเก็บได้ มาตรฐาน 3.2 เมตร",
    category: "อุปกรณ์ฝึกซ้อม",
    price: 1850,
    rating: 4.8,
    soldCount: 410,
    description: "บุฟองน้ำกันกระแทกหนา 2 นิ้ว แข็งแรง พกพาสะดวก",
    usageGuide: "กางประกอบภายใน 3 นาที เหมาะสำหรับซ้อมเตะเป้าและลงนวม",
    packageSize: "ชุด 1 สังเวียน + กระเป๋า",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80",
  },
];

const mockAuctions: AuctionCardItem[] = [
  {
    id: "auc-001",
    code: "รหัส AUC-001",
    title: "เจ้าพยัคฆ์ดำ แข้งหน้าจัด ปากไว เชิงบนดีเยี่ยม",
    currentBid: 32000,
    initialPrice: 15000,
    countdown: "01:24:18",
    bloodline: "ยอดมงคล + ม้าสีหมอก (3 รุ่น)",
    weight: "2.85 กก.",
    age: "11 เดือน",
    imageUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80",
    status: "live",
    bidsCount: 14,
  },
  {
    id: "auc-002",
    code: "รหัส AUC-002",
    title: "เจ้าหยกคีรี ลีลาพริ้ว วิ่งสาดแข้ง ตีเจ็บลึก",
    currentBid: 28500,
    initialPrice: 12000,
    countdown: "02:45:10",
    bloodline: "หยกคีรีแท้ 100% สายเลือดแชมป์",
    weight: "2.70 กก.",
    age: "10 เดือน",
    imageUrl: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=600&q=80",
    status: "live",
    bidsCount: 9,
  },
  {
    id: "auc-003",
    code: "รหัส AUC-003",
    title: "เจ้าเพชรแท้ ก๋อยพัฒนาร้อย เบอร์แข้งหนักหน่วง",
    currentBid: 18000,
    initialPrice: 18000,
    countdown: "เปิดรอบ 20:00 น.",
    bloodline: "ก๋อยเพชรดำ X เทพลีลา",
    weight: "2.90 กก.",
    age: "12 เดือน",
    imageUrl: "https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=600&q=80",
    status: "upcoming",
    bidsCount: 0,
  },
  {
    id: "auc-004",
    code: "รหัส AUC-004",
    title: "เจ้าแสงทอง ม้าล่อเงินล้าน (ปิดประมูลแล้ว)",
    currentBid: 54000,
    initialPrice: 20000,
    countdown: "จบการประมูล",
    bloodline: "พายุสายฟ้า + ทองคำแท้",
    weight: "2.75 กก.",
    age: "11 เดือน",
    imageUrl: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=600&q=80",
    status: "ended",
    bidsCount: 27,
  },
];

const mockLiveStreams: LiveStreamItem[] = [
  {
    id: "live-01",
    title: "ถ่ายทอดสดทดสอบเชิงชน: คัดเกรดไก่หนุ่มสายพายุสายฟ้า (3 ยก)",
    arena: "สนามซ้อม Cyber Arena (อยุธยา)",
    scheduleTime: "กำลังถ่ายทอดสดขณะนี้",
    status: "live",
    viewersCount: 1428,
    matchup: "เจ้าพายุจูเนียร์ (#CF-902) VS คู่ซ้อมแชมป์สนามกลาง",
    stakeLabel: "โชว์เชิงชน + วัดความแม่นเดือย",
    thumbnailUrl: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1000&q=80",
    memberOnly: false,
  },
  {
    id: "live-02",
    title: "ศึกสายเลือดเงินล้าน: รอบชิงชนะเลิศ ชมรมอนุรักษ์ไก่ชน",
    arena: "สนามกีฬาไก่ชนมาตรฐานภาคกลาง",
    scheduleTime: "วันนี้ 19:30 น.",
    status: "upcoming",
    viewersCount: 380,
    matchup: "ซุ้ม Cyber Gamecock VS ซุ้มเพชรบูรพา",
    stakeLabel: "ชิงเดิมพัน 660,000 บาท",
    thumbnailUrl: "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?auto=format&fit=crop&w=1000&q=80",
    memberOnly: true,
  },
  {
    id: "live-03",
    title: "ย้อนหลัง: คลิปเตะเป้า #CF-881 เจ้าพายุสายฟ้า (ยก 2 ชนะน็อก)",
    arena: "สนามมาตรฐานภาคกลาง",
    scheduleTime: "ย้อนหลัง Full HD",
    status: "replay",
    viewersCount: 9420,
    matchup: "เจ้าพายุสายฟ้า VS ยอดเชิงดอย",
    stakeLabel: "สถิติ 330,000 บ. (ยก 2)",
    thumbnailUrl: "https://images.unsplash.com/photo-1563281577-a7be47e20db9?auto=format&fit=crop&w=1000&q=80",
    memberOnly: false,
  },
];

const mockLiveTickets: LiveTicketPass[] = [
  {
    id: "pass-day",
    name: "บัตรรับชมถ่ายทอดสด 1 วัน (Day Pass)",
    duration: "ใช้งานได้ 24 ชั่วโมง",
    price: 199,
    perks: [
      "ชมถ่ายทอดสดความคมชัด Full HD 1080p",
      "สลับมุมกล้องได้ 2 มุม (มุมกว้าง / โคลสอัพ)",
      "เข้าห้องแชทวิเคราะห์เชิงชนเรียลไทม์",
    ],
  },
  {
    id: "pass-vip",
    name: "บัตร VIP Member รายเดือน (All-Access)",
    duration: "30 วัน + สิทธิ์ดูย้อนหลังทั้งหมด",
    price: 590,
    recommended: true,
    perks: [
      "ชมสดทุกคู่เดือด + คลังคลิปเตะเป้า Full HD",
      "รับสิทธิ์เข้าร่วมห้องประมูลสดทันที",
      "ส่วนลดค่าจองไก่ชนและไข่เชื้อ 5% ตลอดเดือน",
    ],
  },
];

const mockTrackings: Record<string, TrackingOrder> = {
  "CY-8902": {
    trackingId: "CY-8902",
    orderRef: "ORD-8902",
    receiptNo: "INV-2026-0890",
    memberCode: "CF-MEM99",
    recipientName: "สมาชิก Cyber Gamecock",
    recipientPhone: "086-777-7777",
    itemDescription: "เจ้าเสือดำ แข้งหน้าถี่ ปากไว (พร้อมใบรับรอง DNA) + กรงแอร์มาตรฐาน",
    status: "กำลังขนส่ง (รถแอร์)",
    origin: "ศูนย์กระจายพันธุ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
    destination: "55/9 ถ.พหลโยธิน เขตจตุจักร กทม. 10900",
    currentLocation: "ด่านทางด่วนดินแดง (มุ่งหน้าจตุจักร)",
    driverName: "นายวีระชัย ขนส่งสัตว์ปีก",
    driverPhone: "081-990-4411",
    vehiclePlate: "ฮภ-4821 กรุงเทพมหานคร (รถตู้ควบคุมอุณหภูมิ)",
    dispatchedAt: "17 ธ.ค. 2569 • 11:30 น.",
    estArrival: "วันนี้ 15:45 น.",
    vanTemp: "25.2 °C",
  },
  "CY-8854": {
    trackingId: "CY-8854",
    orderRef: "ORD-8854",
    receiptNo: "INV-2026-0885",
    memberCode: "CF-MEM99",
    recipientName: "สมาชิก Cyber Gamecock",
    recipientPhone: "086-777-7777",
    itemDescription: "สมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ (2 กระปุก) + วิตามินแคลเซียม",
    status: "เตรียมจัดส่ง",
    origin: "คลังเวชภัณฑ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
    destination: "55/9 ถ.พหลโยธิน เขตจตุจักร กทม. 10900",
    currentLocation: "จุดแพ็กสินค้าและตรวจสอบอุณหภูมิคลังกลาง",
    driverName: "รอจัดสรรรถขนส่งรอบถัดไป",
    driverPhone: "02-888-9900",
    vehiclePlate: "พัสดุด่วนควบคุมอุณหภูมิ",
    dispatchedAt: "รอปล่อยรถรอบ 09:00 น.",
    estArrival: "พรุ่งนี้ 14:00 น.",
    vanTemp: "24.8 °C",
  },
  "CY-8801": {
    trackingId: "CY-8801",
    orderRef: "ORD-8801",
    receiptNo: "INV-2026-0881",
    memberCode: "CF-VIP99",
    recipientName: "คุณสมศักดิ์ ส.ไก่ชน",
    recipientPhone: "089-456-7890",
    itemDescription: "เจ้าพายุสายฟ้า (#CF-881) + สมุนไพรบำรุงกำลัง 2 กระปุก",
    status: "กำลังขนส่ง (รถแอร์)",
    origin: "ศูนย์กระจายพันธุ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
    destination: "142/8 ม.4 ต.บ้านสวน อ.เมือง จ.ชลบุรี 20000",
    currentLocation: "ทางหลวงพิเศษหมายเลข 7 (มอเตอร์เวย์ กม.48)",
    driverName: "นายพงษ์ศักดิ์ สายชล",
    driverPhone: "089-112-3344",
    vehiclePlate: "นข-8810 พระนครศรีอยุธยา (รถตู้แอร์ VIP)",
    dispatchedAt: "17 ธ.ค. 2569 • 10:30 น.",
    estArrival: "วันนี้ 16:30 น.",
    vanTemp: "25.4 °C",
  },
  "CY-8601": {
    trackingId: "CY-8601",
    orderRef: "ORD-8601",
    receiptNo: "INV-2026-0860",
    memberCode: "CF-VIP99",
    recipientName: "คุณสมศักดิ์ ส.ไก่ชน",
    recipientPhone: "089-456-7890",
    itemDescription: "สังเวียนฝึกซ้อมพับเก็บได้ มาตรฐาน 3.2 เมตร",
    status: "จัดส่งแล้ว",
    origin: "คลังอุปกรณ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
    destination: "142/8 ม.4 ต.บ้านสวน อ.เมือง จ.ชลบุรี 20000",
    currentLocation: "ส่งมอบถึงมือผู้รับเรียบร้อยแล้ว (เซ็นรับโดย คุณสมศักดิ์)",
    driverName: "นายพงษ์ศักดิ์ สายชล",
    driverPhone: "089-112-3344",
    vehiclePlate: "นข-8810 พระนครศรีอยุธยา",
    dispatchedAt: "10 ธ.ค. 2569 • 13:00 น.",
    estArrival: "ส่งถึงเมื่อ 10 ธ.ค. 2569 • 16:50 น.",
    vanTemp: "25.0 °C",
  },
  "CY-8802": {
    trackingId: "CY-8802",
    orderRef: "ORD-8742",
    receiptNo: "INV-2026-0874",
    memberCode: "CF-MEM412",
    recipientName: "คุณประพันธ์ ซุ้มพยัคฆ์อีสาน",
    recipientPhone: "081-234-9988",
    itemDescription: "ไข่เชื้อคู่ผสมเงินล้าน Tier VIP จำนวน 3 ฟอง (กล่องโฟมสุญญากาศ) + นวมครอบเดือย",
    status: "เตรียมจัดส่ง",
    origin: "ศูนย์เพาะพันธุ์ Cyber Farm (จ.พระนครศรีอยุธยา)",
    destination: "88/12 ถ.มิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000",
    currentLocation: "ห้องควบคุมอุณหภูมิไข่เชื้อ (แพ็กสุญญากาศเสร็จสิ้น)",
    driverName: "นายสุริยา สายอีสาน",
    driverPhone: "084-332-7788",
    vehiclePlate: "ฮท-3902 กรุงเทพมหานคร (รถตู้แอร์สายอีสาน)",
    dispatchedAt: "เตรียมปล่อยรถรอบ 20:00 น.",
    estArrival: "พรุ่งนี้ 11:00 น.",
    vanTemp: "24.0 °C",
  },
};

const mockReceipts: ReceiptOrder[] = [
  {
    receiptNo: "INV-2026-0890",
    orderRef: "ORD-8902",
    trackingId: "CY-8902",
    issuedAt: "17 ธ.ค. 2569 • 10:15 น.",
    status: "paid",
    paymentMethod: "PromptPay QR (ธนาคารกสิกรไทย)",
    customerName: "สมาชิก Cyber Gamecock",
    customerPhone: "086-777-7777",
    customerAddress: "55/9 ถ.พหลโยธิน แขวงจตุจักร เขตจตุจักร กทม. 10900",
    memberCode: "CF-MEM99",
    items: [
      {
        id: "ri-0a",
        code: "CF-101",
        name: "เจ้าเสือดำ แข้งหน้าถี่ ปากไว (พร้อมใบรับรอง DNA)",
        categoryLabel: "ไก่ชนมีชีวิต",
        quantity: 1,
        unitPrice: 35000,
      },
    ],
    shippingFee: 1200,
    discountAmount: 1750,
    note: "จัดส่งรถตู้ควบคุมอุณหภูมิถึงปลายทางเรียบร้อยแล้ว",
  },
  {
    receiptNo: "INV-2026-0885",
    orderRef: "ORD-8854",
    trackingId: "CY-8854",
    issuedAt: "16 ธ.ค. 2569 • 16:30 น.",
    status: "pending",
    paymentMethod: "รอการชำระเงิน (PromptPay QR)",
    customerName: "สมาชิก Cyber Gamecock",
    customerPhone: "086-777-7777",
    customerAddress: "55/9 ถ.พหลโยธิน แขวงจตุจักร เขตจตุจักร กทม. 10900",
    memberCode: "CF-MEM99",
    items: [
      {
        id: "ri-0b",
        code: "MED-01",
        name: "สมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ (100 เม็ด)",
        categoryLabel: "บำรุงกำลัง",
        quantity: 2,
        unitPrice: 450,
      },
      {
        id: "ri-0c",
        code: "MED-04",
        name: "วิตามินเข้มข้น แคลเซียมเสริมสร้างกระดูกและเดือย",
        categoryLabel: "วิตามิน",
        quantity: 1,
        unitPrice: 390,
      },
    ],
    shippingFee: 60,
    discountAmount: 0,
    note: "รอตรวจสอบยอดโอนเพื่อจัดส่งพัสดุด่วน",
  },
  {
    receiptNo: "INV-2026-0881",
    orderRef: "ORD-8801",
    trackingId: "CY-8801",
    issuedAt: "17 ธ.ค. 2569 • 09:42 น.",
    status: "deposit",
    paymentMethod: "PromptPay QR (ธนาคารกสิกรไทย)",
    customerName: "คุณสมศักดิ์ ส.ไก่ชน",
    customerPhone: "089-456-7890",
    customerAddress: "142/8 ม.4 ต.บ้านสวน อ.เมือง จ.ชลบุรี 20000",
    memberCode: "CF-VIP99",
    items: [
      {
        id: "ri-1",
        code: "#CF-881",
        name: "เจ้าพายุสายฟ้า (พม่ารำวงลูกผสม + ใบ DNA 3 รุ่น)",
        categoryLabel: "ไก่ชนมีชีวิต",
        quantity: 1,
        unitPrice: 35000,
      },
      {
        id: "ri-2",
        code: "MED-01",
        name: "สมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ (100 เม็ด)",
        categoryLabel: "เวชภัณฑ์",
        quantity: 2,
        unitPrice: 450,
      },
    ],
    shippingFee: 1200,
    discountAmount: 1795,
    depositPaid: 10591,
    note: "จัดส่งด้วยรถตู้ควบคุมอุณหภูมิ 25.4 °C แจ้งทะเบียนรถและเบอร์คนขับก่อนออกเดินทาง",
  },
  {
    receiptNo: "INV-2026-0860",
    orderRef: "ORD-8601",
    trackingId: "CY-8601",
    issuedAt: "10 ธ.ค. 2569 • 11:20 น.",
    status: "paid",
    paymentMethod: "โอนผ่านบัญชีธนาคาร (กสิกรไทย)",
    customerName: "คุณสมศักดิ์ ส.ไก่ชน",
    customerPhone: "089-456-7890",
    customerAddress: "142/8 ม.4 ต.บ้านสวน อ.เมือง จ.ชลบุรี 20000",
    memberCode: "CF-VIP99",
    items: [
      {
        id: "ri-2b",
        code: "MED-06",
        name: "สังเวียนฝึกซ้อมพับเก็บได้ มาตรฐาน 3.2 เมตร",
        categoryLabel: "อุปกรณ์ฝึกซ้อม",
        quantity: 1,
        unitPrice: 1850,
      },
    ],
    shippingFee: 150,
    discountAmount: 93,
    note: "จัดส่งเรียบร้อยแล้ว",
  },
  {
    receiptNo: "INV-2026-0874",
    orderRef: "ORD-8742",
    trackingId: "CY-8802",
    issuedAt: "15 ธ.ค. 2569 • 14:15 น.",
    status: "paid",
    paymentMethod: "โอนผ่านบัญชีธนาคาร (ไทยพาณิชย์)",
    customerName: "คุณประพันธ์ ซุ้มพยัคฆ์อีสาน",
    customerPhone: "081-234-9988",
    customerAddress: "88/12 ถ.มิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000",
    memberCode: "CF-MEM412",
    items: [
      {
        id: "ri-3",
        code: "PAIR-YOK-99",
        name: "ไข่เชื้อคู่ผสมเงินล้าน: พ่อหยกคีรี X แม่กุหลาบทอง (ชุด 3 ฟอง)",
        categoryLabel: "ไข่เชื้อพร้อมเพาะ",
        quantity: 3,
        unitPrice: 3500,
      },
      {
        id: "ri-4",
        code: "MED-03",
        name: "นวมครอบเดือยอย่างดี หนังแท้เกรดฟาร์มแข่ง",
        categoryLabel: "อุปกรณ์ฝึกซ้อม",
        quantity: 2,
        unitPrice: 290,
      },
    ],
    shippingFee: 250,
    discountAmount: 554,
    note: "ส่องตรวจเชื้อแล้ว 100% แพ็กกล่องโฟมสุญญากาศกันกระแทก",
  },
  {
    receiptNo: "INV-2026-0852",
    orderRef: "ORD-8520",
    issuedAt: "08 ธ.ค. 2569 • 15:40 น.",
    status: "paid",
    paymentMethod: "โอนผ่านบัญชีธนาคาร (ไทยพาณิชย์)",
    customerName: "คุณประพันธ์ ซุ้มพยัคฆ์อีสาน",
    customerPhone: "081-234-9988",
    customerAddress: "88/12 ถ.มิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40000",
    memberCode: "CF-MEM412",
    items: [
      {
        id: "ri-4b",
        code: "MED-05",
        name: "ยาหยอดตาสูตรฟาร์ม ลดอาการตาอักเสบ-ตาปิด",
        categoryLabel: "รักษาแผล",
        quantity: 2,
        unitPrice: 240,
      },
      {
        id: "ri-4c",
        code: "MED-02",
        name: "สเปรย์ห้ามเลือด & สมานแผลสด สูตรนาโนแคร์",
        categoryLabel: "รักษาแผล",
        quantity: 1,
        unitPrice: 320,
      },
    ],
    shippingFee: 60,
    discountAmount: 40,
  },
  {
    receiptNo: "INV-2026-0869",
    orderRef: "ORD-8690",
    issuedAt: "14 ธ.ค. 2569 • 18:05 น.",
    status: "pending",
    paymentMethod: "รอการชำระเงิน (PromptPay QR)",
    customerName: "คุณวิชัย กิตติพงศ์",
    customerPhone: "086-555-3321",
    customerAddress: "29 ซ.สุขสวัสดิ์ 14 แขวงจอมทอง เขตจอมทอง กทม. 10150",
    memberCode: "CF-MEM108",
    items: [
      {
        id: "ri-5",
        code: "PASS-VIP",
        name: "บัตร VIP Member รายเดือน (All-Access Live & Replay)",
        categoryLabel: "บัตรรับชมถ่ายทอดสด",
        quantity: 1,
        unitPrice: 590,
      },
      {
        id: "ri-6",
        code: "MED-04",
        name: "วิตามินเข้มข้น แคลเซียมเสริมสร้างกระดูกและเดือย",
        categoryLabel: "วิตามิน",
        quantity: 1,
        unitPrice: 390,
      },
    ],
    shippingFee: 60,
    discountAmount: 0,
    note: "กรุณาชำระภายใน 24 ชั่วโมงเพื่อเปิดใช้งานสิทธิ์บัตร VIP ทันที",
  },
];

const mockNotifications: NotificationItem[] = [
  {
    id: "noti-ship-8902",
    title: "รถตู้ควบคุมอุณหภูมิออกเดินทางแล้ว",
    message: "พัสดุ CY-8902 (เจ้าเสือดำ แข้งหน้าถี่) กำลังมุ่งหน้าเขตจตุจักร อุณหภูมิคงที่ 25.2 °C",
    category: "shipping",
    createdAt: "15 นาทีที่แล้ว",
    isRead: false,
    memberCode: "CF-MEM99",
    actionType: "tracking",
    actionTarget: "CY-8902",
    actionLabel: "ดูสถานะรถขนส่ง",
  },
  {
    id: "noti-bill-0885",
    title: "แจ้งเตือนบิลรอชำระเงิน INV-2026-0885",
    message: "คำสั่งซื้อสมุนไพรบำรุงกำลัง ไซเบอร์ เพาเวอร์ รอการชำระเงินเพื่อจัดส่งรอบถัดไป",
    category: "receipt",
    createdAt: "2 ชั่วโมงที่แล้ว",
    isRead: false,
    memberCode: "CF-MEM99",
    actionType: "receipt",
    actionTarget: "INV-2026-0885",
    actionLabel: "เปิดดูบิลใบเสร็จ",
  },
  {
    id: "noti-ship-8801",
    title: "อัปเดตตำแหน่งรถตู้แอร์ CY-8801",
    message: "เจ้าพายุสายฟ้า (#CF-881) เดินทางถึงมอเตอร์เวย์ กม.48 คาดว่าถึงชลบุรี 16:30 น.",
    category: "shipping",
    createdAt: "25 นาทีที่แล้ว",
    isRead: false,
    memberCode: "CF-VIP99",
    actionType: "tracking",
    actionTarget: "CY-8801",
    actionLabel: "ติดตามพัสดุ",
  },
  {
    id: "noti-bill-0881",
    title: "รับยอดมัดจำ 30% เรียบร้อยแล้ว",
    message: "บิล INV-2026-0881 ยืนยันยอดมัดจำแล้ว ส่วนที่เหลือชำระเมื่อรับไก่ชนปลายทาง",
    category: "receipt",
    createdAt: "3 ชั่วโมงที่แล้ว",
    isRead: true,
    memberCode: "CF-VIP99",
    actionType: "receipt",
    actionTarget: "INV-2026-0881",
    actionLabel: "ตรวจสอบใบเสร็จ",
  },
  {
    id: "noti-ship-8802",
    title: "ส่องตรวจเชื้อและแพ็กสุญญากาศเสร็จสิ้น",
    message: "พัสดุ CY-8802 (ไข่เชื้อคู่ผสมเงินล้าน 3 ฟอง) เตรียมขึ้นรถตู้แอร์สายอีสานรอบ 20:00 น.",
    category: "shipping",
    createdAt: "1 ชั่วโมงที่แล้ว",
    isRead: false,
    memberCode: "CF-MEM412",
    actionType: "tracking",
    actionTarget: "CY-8802",
    actionLabel: "ดูรายละเอียดจัดส่ง",
  },
  {
    id: "noti-pub-auction",
    title: "เปิดประมูลสดสายเลือดแชมป์คืนนี้",
    message: "ห้องประมูลสดเปิดบิดพ่อพันธุ์สายหยกคีรีแท้ 100% พร้อมใบรับรอง DNA 3 รุ่น",
    category: "auction",
    createdAt: "30 นาทีที่แล้ว",
    isRead: false,
    actionType: "link",
    actionTarget: "/auctions",
    actionLabel: "เข้าห้องประมูลสด",
  },
  {
    id: "noti-pub-live",
    title: "กำลังถ่ายทอดสดสนามชนมาตรฐาน",
    message: "รับชมคู่เอกชิงเดิมพันเงินล้าน และคลิปเตะเป้าคัดเกรดชุดใหม่ประจำสัปดาห์",
    category: "live",
    createdAt: "1 ชั่วโมงที่แล้ว",
    isRead: false,
    actionType: "link",
    actionTarget: "/live",
    actionLabel: "รับชมถ่ายทอดสด",
  },
  {
    id: "noti-pub-egg",
    title: "ไข่เชื้อคู่ผสม Tier VIP เปิดจองรอบใหม่",
    message: "คู่ผสมพ่อหยกคีรี X แม่กุหลาบทอง คัดพิเศษจำนวนจำกัด รับประกันมีเชื้อ 100%",
    category: "system",
    createdAt: "เมื่อวานนี้",
    isRead: true,
    actionType: "link",
    actionTarget: "/eggs",
    actionLabel: "ดูคู่ผสมไข่เชื้อ",
  },
];

export const farmService = {
  async getChickenList(): Promise<ChickenProduct[]> {
    return Promise.resolve(mockChickens);
  },

  async getEggList(): Promise<EggProduct[]> {
    return Promise.resolve(mockEggs);
  },

  async getMedicalList(): Promise<MedicalProduct[]> {
    return Promise.resolve(mockMedicals);
  },

  async getAuctionList(): Promise<AuctionCardItem[]> {
    return Promise.resolve(mockAuctions);
  },

  async getLiveStreamList(): Promise<LiveStreamItem[]> {
    return Promise.resolve(mockLiveStreams);
  },

  async getLiveTicketPasses(): Promise<LiveTicketPass[]> {
    return Promise.resolve(mockLiveTickets);
  },

  async getTrackingById(id: string): Promise<TrackingOrder | null> {
    const formattedId = id.trim().toUpperCase();
    return Promise.resolve(mockTrackings[formattedId] || null);
  },

  async getTrackingList(user?: UserProfile | null): Promise<TrackingOrder[]> {
    // Enforce authorization boundary: guests cannot fetch shipment list, members only receive their own shipments,
    // and only admin can view all customers' shipments.
    if (!user) {
      return Promise.resolve([]);
    }

    let customTrackings: TrackingOrder[] = [];
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem("cyber_farm_custom_trackings");
        if (saved) {
          customTrackings = JSON.parse(saved) as TrackingOrder[];
        }
      } catch {
        customTrackings = [];
      }
    }

    const allTrackings = [...customTrackings, ...Object.values(mockTrackings)];

    if (user.role === "admin") {
      return Promise.resolve(allTrackings);
    }

    const ownTrackings = allTrackings.filter(
      (item) =>
        (user.memberCode && item.memberCode === user.memberCode) ||
        (user.phone && item.recipientPhone === user.phone)
    );
    return Promise.resolve(ownTrackings);
  },

  async getReceiptList(user?: UserProfile | null): Promise<ReceiptOrder[]> {
    // Enforce authorization boundary: guests cannot fetch bills, members only receive their own bills,
    // and only admin can view all customers' bills. (Replace with authenticated backend API later.)
    if (!user) {
      return Promise.resolve([]);
    }

    let customReceipts: ReceiptOrder[] = [];
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem("cyber_farm_custom_receipts");
        if (saved) {
          customReceipts = JSON.parse(saved) as ReceiptOrder[];
        }
      } catch {
        customReceipts = [];
      }
    }

    const allReceipts = [...customReceipts, ...mockReceipts];

    if (user.role === "admin") {
      return Promise.resolve(allReceipts);
    }
    const ownReceipts = allReceipts.filter(
      (receipt) =>
        (user.memberCode && receipt.memberCode === user.memberCode) ||
        (user.phone && receipt.customerPhone === user.phone)
    );
    return Promise.resolve(ownReceipts);
  },

  async getNotificationList(user?: UserProfile | null): Promise<NotificationItem[]> {
    let customNotifications: NotificationItem[] = [];
    if (typeof window !== "undefined") {
      try {
        const saved = window.localStorage.getItem("cyber_farm_custom_notifications");
        if (saved) {
          customNotifications = JSON.parse(saved) as NotificationItem[];
        }
      } catch {
        customNotifications = [];
      }
    }

    const allNotifications = [...customNotifications, ...mockNotifications];

    if (!user) {
      // Guests only see public broadcasts (items without a specific memberCode)
      return Promise.resolve(allNotifications.filter((item) => !item.memberCode));
    }

    if (user.role === "admin") {
      return Promise.resolve(allNotifications);
    }

    // Logged-in members see their own personal alerts + public broadcasts
    return Promise.resolve(
      allNotifications.filter(
        (item) => !item.memberCode || item.memberCode === user.memberCode
      )
    );
  },
};

