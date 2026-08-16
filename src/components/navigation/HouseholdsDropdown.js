"use client";

import { householdsMenu } from "@/data/navigation";
import { IconBadge, NavIcon, ChevronRightIcon } from "./nav-icons";

export default function HouseholdsDropdown({ accentClass, textClass, badgeClass }) {
  const { left, right } = householdsMenu;

  return (
    <div className="bg-white rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden">
      <div className="grid grid-cols-[1.35fr_1fr]">
        {/* Left column */}
        <div className="p-4 border-r border-gray-100">
          <div className="flex items-center gap-2.5 mb-3">
            <IconBadge name={left.icon} accentClass={accentClass} size="sm" />
            <div>
              <p className={`text-[10px] font-bold tracking-[0.08em] ${textClass}`}>
                {left.title}
              </p>
              <p className="text-xs text-gray-500">{left.subtitle}</p>
            </div>
          </div>

          <ul className="divide-y divide-gray-100 max-h-[340px] overflow-y-auto overscroll-contain">
            {left.items.map((item) => (
              <li key={item.label}>
                <div className="group py-2 -mx-1 px-1 rounded-md">
                  <a
                    href={item.href}
                    className="flex items-start gap-2.5 rounded-md transition-colors"
                  >
                    <span className={`shrink-0 mt-0.5 ${textClass}`}>
                      <NavIcon name={item.icon} className="w-3.5 h-3.5" />
                    </span>
                    <span className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[13px] text-gray-800 leading-snug group-hover:text-gray-900">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span
                          className={`text-[9px] font-bold uppercase px-1.5 py-px rounded-full text-white ${badgeClass}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </a>
                  {item.children && (
                    <ul className="mt-1.5 space-y-1 pl-6">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <a
                            href={child.href}
                            className="flex items-center gap-1.5 text-xs text-gray-600 hover:text-gray-900 transition-colors"
                          >
                            <span className={`w-1 h-1 rounded-full ${badgeClass}`} />
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right column */}
        <div className="p-4 bg-gray-50/60">
          <div className="flex items-center gap-2.5 mb-3">
            <IconBadge name={right.icon} accentClass={accentClass} size="sm" />
            <div>
              <p className={`text-[10px] font-bold tracking-[0.08em] ${textClass}`}>
                {right.title}
              </p>
              <p className="text-xs text-gray-500">{right.subtitle}</p>
            </div>
          </div>

          <ul className="space-y-1.5">
            {right.items.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group flex items-center gap-2.5 bg-white rounded-lg px-3 py-2.5 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all"
                >
                  <span className={textClass}>
                    <NavIcon name={item.icon} className="w-3.5 h-3.5" />
                  </span>
                  <span className="flex-1 text-[13px] text-gray-800 font-medium leading-snug">
                    {item.label}
                  </span>
                  <ChevronRightIcon className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all ${textClass}`} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
