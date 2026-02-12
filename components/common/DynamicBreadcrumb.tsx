"use client";

import * as React from "react";

import { usePathname } from "next/navigation";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

import { sidebarData } from "@/data/sidebar";

const formatBreadcrumbSegment = (segment: string): string => {
  return segment
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function DynamicBreadcrumb() {
  const pathname = usePathname();
  
  const pathSegments = pathname.split("/").filter(Boolean);

  const findLinkWithParent = (url: string) => {
    // Check main items and their children
    for (const item of sidebarData) {
      if (item.type === "sub" && item.children) {
        for (const child of item.children) {
          if (child.url === url) {
            return { parentTitle: item.title, linkTitle: child.title };
          }
        }
      }
      
      if (item.type === "link" && item.url === url) {
        return { parentTitle: undefined, linkTitle: item.title };
      }
    }

    return undefined;
  };

  // Try to find an exact match for the current URL in the sidebar
  const exactMatch = findLinkWithParent(pathname);

  if (exactMatch) {
    const { parentTitle, linkTitle } = exactMatch;
    
    const labels = parentTitle ? [parentTitle, linkTitle] : [linkTitle];

    return (
      <Breadcrumb className="hidden lg:flex">
        <BreadcrumbList>
          {labels.map((label, index) => {
            const isLast = index === labels.length - 1;

            return (
              <React.Fragment key={label}>
                {index > 0 && <BreadcrumbSeparator />}

                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="text-sm font-normal text-gray-900 dark:text-gray-100">{label}</BreadcrumbPage>
                  ) : (
                    <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{label}</span>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    );
  }

  // Fallback: Generate breadcrumbs from path segments
  return (
    <Breadcrumb className="hidden lg:flex">
      <BreadcrumbList>
        {pathSegments.map((segment, index) => {
          const href = "/" + pathSegments.slice(0, index + 1).join("/");
          const isLast = index === pathSegments.length - 1;
          const formattedSegment = formatBreadcrumbSegment(segment);
          
          // You can add more generic ID detection here if needed, 
          // e.g. if segment looks like an ID, show "Details" or similar.
          // For now, we just show the formatted segment.

          return (
            <React.Fragment key={href}>
              {index > 0 && <BreadcrumbSeparator />}
              
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage className="text-sm font-normal text-gray-900 dark:text-gray-100">
                    {formattedSegment}
                  </BreadcrumbPage>
                ) : (
                  <span className="text-sm font-normal text-gray-500 dark:text-gray-400">{formattedSegment}</span>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
