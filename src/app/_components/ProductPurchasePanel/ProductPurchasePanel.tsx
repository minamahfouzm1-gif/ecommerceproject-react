"use client";

import { useState } from "react";
import { LuMinus, LuPlus } from "react-icons/lu";
import AddButton from "@/app/_components/AddButton/AddButton";
import { BsLightningChargeFill } from "react-icons/bs";
import Link from "next/link";


interface ProductPurchasePanelProps {
  price: number;
  stock: number;
  id: string;
}

export default function ProductPurchasePanel({
  price,
  stock,
  id,
}: ProductPurchasePanelProps) {
  const [quantity, setQuantity] = useState(stock > 0 ? 1 : 0);

  const totalPrice = price * quantity;

  return (
    <>
      <div className="mt-6">
        <label className="text-sm font-medium text-[#364153]">Quantity</label>

        <div className="mt-2 flex items-center gap-4">
          <div className="flex h-13 items-center rounded-lg border-2 border-[#e5e7eb]">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-12 w-13 items-center justify-center text-[#4a5565] transition-colors hover:bg-[#f9fafb] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuMinus className="h-4 w-4" />
            </button>

            <span className="w-16 text-center text-lg font-medium text-[#364153]">
              {quantity}
            </span>

            <button
              type="button"
              onClick={() => setQuantity(Math.min(stock, quantity + 1))}
              disabled={quantity >= stock}
              aria-label="Increase quantity"
              className="flex h-12 w-13 items-center justify-center text-[#4a5565] transition-colors hover:bg-[#f9fafb] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LuPlus className="h-4 w-4" />
            </button>
          </div>

          <span className="text-sm font-medium text-[#6a7282]">
            {stock} available
          </span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between rounded-lg bg-[#f9fafb] p-4">
        <span className="text-base font-medium text-[#4a5565]">
          Total Price:
        </span>

        <span className="text-2xl font-bold text-[#16a34a]">
          {totalPrice.toLocaleString("en-US")} EGP
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        <AddButton
          id={id}
          count={quantity}
          word="Add to Cart"
          classes="flex h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#16a34a] px-6 text-base font-semibold text-white transition-colors hover:bg-[#15803d] disabled:cursor-not-allowed disabled:opacity-50"
        />

        <Link
          href="/checkout"
          className="flex h-13 w-full items-center justify-center gap-2 rounded-lg bg-[#101828] px-6 text-base font-semibold text-white transition-colors hover:bg-[#1e2939]"
        >
          <BsLightningChargeFill />
          Buy Now
        </Link>
      </div>
    </>
  );
}
