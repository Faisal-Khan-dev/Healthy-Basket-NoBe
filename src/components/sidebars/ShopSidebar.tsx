// components/shop/ShopSidebar.tsx
"use client";

import { useEffect, useMemo, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { getProductCategories } from "@/data/products";

interface ShopSidebarProps {
  selectedCategories?: string[];
  onCategoryChange?: (categories: string[]) => void;
}

export default function ShopSidebar({
  selectedCategories = [],
  onCategoryChange,
}: ShopSidebarProps) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const categories = useMemo(() => getProductCategories(), []);
  const isInitialSyncDone = useRef(false);

  useEffect(() => {
    if (!categoryParam || isInitialSyncDone.current) return;
    isInitialSyncDone.current = true;
    const urlCategories = categoryParam
      .split(",")
      .map((category) => category.toLowerCase().trim());
    const matchingCategories = categories.filter((category) =>
      urlCategories.includes(category.toLowerCase().trim()),
    );
    if (matchingCategories.length > 0) {
      onCategoryChange?.(matchingCategories);
    }
  }, [categoryParam, onCategoryChange, categories]);

  const handleCheckboxToggle = (cat: string) => {
    const isSelected = selectedCategories.some(
      (c) => c.toLowerCase().trim() === cat.toLowerCase().trim(),
    );

    let updatedList: string[];
    if (isSelected) {
      updatedList = selectedCategories.filter(
        (c) => c.toLowerCase().trim() !== cat.toLowerCase().trim(),
      );
    } else {
      updatedList = [...selectedCategories, cat];
    }

    onCategoryChange?.(updatedList);
  };

  return (
    <div className="space-y-6 sticky top-6">
      <div>
        <h4 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#312117] mb-4 pb-1">
          Categories
        </h4>

        {categories.length === 0 ? (
          <p className="text-xs text-stone-400 font-light mb-3">
            No categories available.
          </p>
        ) : null}

        <div className="space-y-2.5">
          {categories.map((cat) => {
            const checked = selectedCategories.some(
              (c) => c.toLowerCase().trim() === cat.toLowerCase().trim(),
            );

            return (
              <div
                key={cat}
                onClick={() => handleCheckboxToggle(cat)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs cursor-pointer select-none transition-all duration-200 bg-white border shadow-xs hover:shadow-sm ${
                  checked
                    ? "border-[#312117] text-[#312117] font-semibold"
                    : "border-stone-200/90 text-stone-700 hover:text-stone-900 hover:border-stone-300 font-medium"
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    readOnly
                    className="w-4 h-4 rounded border-stone-300 bg-white text-[#312117] focus:ring-0 accent-[#312117] cursor-pointer"
                  />
                  <span>{cat}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
