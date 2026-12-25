import {
  CartItem,
  ChickenProduct,
  EggProduct,
  MedicalProduct,
} from "@/type/farmType";

export function toChickenCartItem(
  item: ChickenProduct
): Omit<CartItem, "quantity"> {
  return {
    id: item.id,
    code: item.code,
    name: item.name,
    categoryLabel: "ไก่ชนมีชีวิต",
    itemType: "chicken",
    unitPrice: item.price,
    imageUrl: item.imageUrl,
    subtitle: `สายเลือด: ${item.bloodline} • นน. ${item.weight}`,
    isDepositEligible: true,
  };
}

export function toEggCartItem(item: EggProduct): Omit<CartItem, "quantity"> {
  return {
    id: item.id,
    code: item.code,
    name: item.pairName,
    categoryLabel: "ไข่เชื้อพร้อมเพาะ",
    itemType: "egg",
    unitPrice: item.pricePerEgg,
    imageUrl: item.imageUrl,
    subtitle: `${item.tier} • ประกันเชื้อ ${item.guaranteeRate}`,
  };
}

export function toMedicalCartItem(
  item: MedicalProduct
): Omit<CartItem, "quantity"> {
  return {
    id: item.id,
    code: item.id.toUpperCase(),
    name: item.name,
    categoryLabel: item.category,
    itemType: "medical",
    unitPrice: item.price,
    imageUrl: item.imageUrl,
    subtitle: item.packageSize,
  };
}
