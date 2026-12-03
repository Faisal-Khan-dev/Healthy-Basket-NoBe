"use client";

import { useRef, useState } from "react";

export interface ShippingData {
  fullName: string;
  address: string;
  houseNo?: string;
  area?: string;
  city: string;
  zipCode: string;
  phone: string;
  whatsapp?: string;
}

interface ShippingFormProps {
  data: ShippingData;
  onChange: (data: ShippingData) => void;
}

export function ShippingForm({ data, onChange }: ShippingFormProps) {
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const whatsappInputRef = useRef<HTMLInputElement>(null);

  const updateField = (field: keyof ShippingData, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const handlePhoneChange = (field: "phone" | "whatsapp", value: string) => {
    const sanitized = value.replace(/\D/g, "").slice(0, 11);

    if (field === "phone") {
      const updated: ShippingData = { ...data, phone: sanitized };
      if (sameAsPhone) {
        updated.whatsapp = sanitized;
      }
      onChange(updated);
    } else {
      onChange({ ...data, whatsapp: sanitized });
    }
  };

  const handleToggleSameAsPhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = e.target.checked;
    setSameAsPhone(isChecked);
    if (isChecked) {
      whatsappInputRef.current?.setCustomValidity("");
      onChange({ ...data, whatsapp: data.phone || "" });
    }
  };

  const handleAddressChange = (houseNoVal: string, areaVal: string) => {
    const combined = [houseNoVal.trim(), areaVal.trim()]
      .filter(Boolean)
      .join(", ");
    onChange({
      ...data,
      houseNo: houseNoVal,
      area: areaVal,
      address: combined,
    });
  };

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(49,33,23,0.06)] hover:shadow-[0_8px_32px_rgba(49,33,23,0.12)] transition-all duration-300 space-y-6 text-left">
      <div className="flex items-center gap-3">
        <span className="w-5 h-5 bg-[#312117] text-white rounded-full flex items-center justify-center font-serif text-xs">
          1
        </span>
        <h2 className="text-lg font-serif tracking-wide text-zinc-900">
          Shipping Information
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
        {/* Full Name */}
        <div className="sm:col-span-2 flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            Full Name
          </label>
          <input
            type="text"
            required
            placeholder="Muhammad Ali"
            value={data.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* House / Flat */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            House / Flat
          </label>
          <input
            type="text"
            required
            placeholder="House #14, Street 5"
            value={data.houseNo || ""}
            onChange={(e) =>
              handleAddressChange(e.target.value, data.area || "")
            }
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* Area / Sector */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            Area / Sector
          </label>
          <input
            type="text"
            required
            placeholder="Gulberg III, Block B"
            value={data.area || ""}
            onChange={(e) =>
              handleAddressChange(data.houseNo || "", e.target.value)
            }
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* City */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            City
          </label>
          <input
            type="text"
            required
            placeholder="Lahore"
            value={data.city}
            onChange={(e) => updateField("city", e.target.value)}
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* Zip Code */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            Zip Code
          </label>
          <input
            type="text"
            required
            placeholder="54000"
            inputMode="numeric"
            pattern="[0-9]*"
            value={data.zipCode}
            onChange={(e) =>
              updateField("zipCode", e.target.value.replace(/\D/g, ""))
            }
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* Phone Number */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase mb-0.5">
            Phone Number
          </label>
          <input
            type="tel"
            required
            maxLength={11}
            pattern="03[0-9]{9}"
            title="Wrong number format. Enter 11 digits starting with 03."
            inputMode="numeric"
            placeholder="03001234567"
            value={data.phone || ""}
            onChange={(e) => {
              e.currentTarget.setCustomValidity("");
              whatsappInputRef.current?.setCustomValidity("");
              handlePhoneChange("phone", e.target.value);
            }}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity(
                "Wrong number format. Enter 11 digits starting with 03.",
              )
            }
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>

        {/* WhatsApp Number */}
        <div className="flex flex-col border-b border-zinc-300 py-1.5 focus-within:border-zinc-800 transition-colors">
          <div className="flex items-center justify-between mb-0.5">
            <label className="text-[9px] font-bold tracking-widest text-zinc-400 uppercase">
              WhatsApp Number
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer text-[10px] text-zinc-500 hover:text-zinc-800">
              <input
                type="checkbox"
                checked={sameAsPhone}
                onChange={handleToggleSameAsPhone}
                className="w-3 h-3 accent-[#312117] rounded cursor-pointer"
              />
              <span>Same as phone</span>
            </label>
          </div>
          <input
            ref={whatsappInputRef}
            type="tel"
            required
            maxLength={11}
            pattern="03[0-9]{9}"
            title="Wrong number format. Enter 11 digits starting with 03."
            inputMode="numeric"
            placeholder="03001234567"
            value={data.whatsapp || ""}
            onChange={(e) => {
              e.currentTarget.setCustomValidity("");
              handlePhoneChange("whatsapp", e.target.value);
            }}
            onInvalid={(e) =>
              e.currentTarget.setCustomValidity(
                "Wrong number format. Enter 11 digits starting with 03.",
              )
            }
            className="w-full bg-transparent text-sm text-zinc-800 placeholder-zinc-300 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
