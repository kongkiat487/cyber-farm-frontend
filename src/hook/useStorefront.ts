"use client";

import { useState, useEffect } from "react";
import { farmService } from "@/service/farmService";
import { useCart } from "./useCart";
import {
  ChickenProduct,
  EggProduct,
  MedicalProduct,
  AuctionCardItem,
} from "@/type/farmType";

export function useStorefront() {
  const { cartCount, toastMessage, addItem, buyNow, addToCart } = useCart();
  const [chickenList, setChickenList] = useState<ChickenProduct[]>([]);
  const [eggList, setEggList] = useState<EggProduct[]>([]);
  const [medicalList, setMedicalList] = useState<MedicalProduct[]>([]);
  const [auctionList, setAuctionList] = useState<AuctionCardItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadData() {
      try {
        setIsLoading(true);
        const [chickens, eggs, medicals, auctions] = await Promise.all([
          farmService.getChickenList(),
          farmService.getEggList(),
          farmService.getMedicalList(),
          farmService.getAuctionList(),
        ]);
        setChickenList(chickens);
        setEggList(eggs);
        setMedicalList(medicals);
        setAuctionList(auctions);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  return {
    cartCount,
    toastMessage,
    chickenList,
    eggList,
    medicalList,
    auctionList,
    isLoading,
    addItem,
    buyNow,
    addToCart,
  };
}
