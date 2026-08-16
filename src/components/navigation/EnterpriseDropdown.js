"use client";

import { enterpriseMenu } from "@/data/navigation";
import { IconBadge, ChevronRightIcon } from "./nav-icons";

export default function EnterpriseDropdown({ accentClass, textClass }) {
  return (
    <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden w-full max-w-[360px]">
      <ul className="divide-y divide-gray-100">
        {enterpriseMenu.items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="group flex items-center gap-3 px-4 py-3 hover:bg-gray-50/80 transition-colors"
            >
              <IconBadge name={item.icon} accentClass={accentClass} size="sm" />
              <span className="flex-1 min-w-0">
                <span className="block text-[13px] font-semibold text-gray-900">
                  {item.label}
                </span>
                <span className="block text-xs text-gray-500 mt-0.5 leading-snug">
                  {item.description}
                </span>
              </span>
              <ChevronRightIcon
                className={`w-3.5 h-3.5 shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ${textClass}`}
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
