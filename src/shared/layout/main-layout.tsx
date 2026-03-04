"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Dropdown, Button } from "antd";
import {
  SettingOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import type { MenuProps } from "antd";
import Image from "next/image";
import VehicleMonitoringIcon from "../components/icons/vehicle-monitoring-icon";
import ReportIcon from "../components/icons/report-icon";
import AnalyticsIcon from "../components/icons/analytics-icon";
import DeliveryTrackerIcon from "../components/icons/delivery-tracker-icon";
import InvestigationIcon from "../components/icons/investigation-icon";
import VehicleIcon from "../components/icons/vehicle-icon";
import GeofenceIcon from "../components/icons/geofence-icon";
import PointOfInterestIcon from "../components/icons/point-of-interest-icon";
import AlertMappingIcon from "../components/icons/alert-mapping-icon";
import React from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "@untitledui/icons";

interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  href: string;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    title: "MENU",
    items: [
      {
        key: "vehicle-monitoring",
        label: "Vehicle Monitoring",
        icon: <VehicleMonitoringIcon />,
        href: "/vehicle-monitoring",
      },
      {
        key: "report",
        label: "Report",
        icon: <ReportIcon />,
        href: "/report",
      },
      {
        key: "analytics",
        label: "Analytics",
        icon: <AnalyticsIcon />,
        href: "/analytics",
      },
      {
        key: "delivery-tracker",
        label: "Delivery Tracker",
        icon: <DeliveryTrackerIcon />,
        href: "/delivery-tracker",
      },
      {
        key: "investigation",
        label: "Investigation",
        icon: <InvestigationIcon />,
        href: "/investigation",
      },
    ],
  },
  {
    title: "SETUP",
    items: [
      {
        key: "vehicle",
        label: "Vehicle",
        icon: <VehicleIcon />,
        href: "/vehicle",
      },
      {
        key: "geofence",
        label: "Geofence",
        icon: <GeofenceIcon />,
        href: "/geofence",
      },
      {
        key: "point-of-interest",
        label: "Point of Interest",
        icon: <PointOfInterestIcon />,
        href: "/point-of-interest",
      },
      {
        key: "alert-mapping",
        label: "Alert Mapping",
        icon: <AlertMappingIcon />,
        href: "/alert-mapping",
      },
    ],
  },
];

const languageItems: MenuProps["items"] = [
  {
    key: "en",
    label: (
      <div className="flex items-center gap-2">
        <Image src="/flags/us-flag.png" alt="English" width={20} height={14} />
        <span>English</span>
      </div>
    ),
  },
  {
    key: "id",
    label: (
      <div className="flex items-center gap-2">
        <Image
          src="/flags/id-flag.png"
          alt="Indonesia"
          width={20}
          height={14}
        />
        <span>Indonesia</span>
      </div>
    ),
  },
];

const profileItems: MenuProps["items"] = [
  { key: "profile", label: "My Profile", icon: <UserOutlined /> },
  { key: "settings", label: "Settings", icon: <SettingOutlined /> },
  { type: "divider" },
  {
    key: "logout",
    label: "Logout",
    icon: <LogoutOutlined />,
    danger: true,
  },
];

function SidebarItem({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const iconColor = isActive ? "var(--color-white)" : "var(--color-light-gray)";

  return (
    <Link href={item.href} className="mb-0.5">
      <div
        className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-150 ${
          isActive
            ? "bg-primary font-medium text-white shadow-sm"
            : "text-light-gray hover:bg-surface hover:text-foreground"
        }`}
      >
        <span className="flex shrink-0 items-center">
          {React.cloneElement(
            item.icon as React.ReactElement<{ fillColor: string }>,
            { fillColor: iconColor }
          )}
        </span>
        <span>{item.label}</span>
      </div>
    </Link>
  );
}

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
  const pathname = usePathname();
  const router = useRouter();
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const handleLanguageSelect: MenuProps["onClick"] = ({ key }) => {
    setSelectedLanguage(key === "en" ? "English" : "Indonesia");
  };

  const handleProfileSelect: MenuProps["onClick"] = ({ key }) => {
    if (key === "logout") {
      console.log("user logout!");
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      {/* Sidebar */}
      <aside className="flex h-full w-60 shrink-0 flex-col border-r border-border bg-background">
        {/* Logo */}
        <div className="flex h-20 w-full items-center justify-center border-b border-border">
          <Image
            src="/logo/logo-name.svg"
            alt="TMS-logo"
            width={100}
            height={100}
          />
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-4 pt-12">
          {navSections.map((section, index) => (
            <div
              key={section.title}
              className={`mb-6 ${index > 0 ? "border-t border-border pt-4" : ""}`}
            >
              <p className="mb-4 px-3 pt-6 text-sm font-normal tracking-widest text-dark-gray">
                {section.title}
              </p>
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <SidebarItem
                    key={item.key}
                    item={item}
                    isActive={
                      pathname === item.href ||
                      pathname.startsWith(item.href + "/")
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main area*/}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-border bg-background px-6">
          {/* Navigasi history */}
          <div className="flex items-center gap-1">
            <Button
              type="text"
              size="small"
              icon={<ChevronLeft />}
              onClick={() => router.back()}
              className="text-muted hover:text-foreground"
            />
            <Button
              type="text"
              size="small"
              icon={<ChevronRight />}
              onClick={() => router.forward()}
              className="text-muted hover:text-foreground"
            />
          </div>

          {/* Language + User */}
          <div className="flex items-center gap-4">
            {/* Language selector */}
            <Dropdown
              menu={{ items: languageItems, onClick: handleLanguageSelect }}
              trigger={["click"]}
            >
              <button className="flex cursor-pointer items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-surface">
                <Image
                  src={
                    selectedLanguage === "English"
                      ? "/flags/us-flag.png"
                      : "/flags/id-flag.png"
                  }
                  alt={selectedLanguage}
                  width={40}
                  height={10}
                />
                <span>{selectedLanguage}</span>

                <ChevronDown className="w-5 h-5 text-muted ml-4" />
              </button>
            </Dropdown>

            {/* User profile */}
            <Dropdown
              menu={{ items: profileItems, onClick: handleProfileSelect }}
              trigger={["click"]}
              placement="bottomRight"
            >
              <button className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors">
                <Avatar
                  size={40}
                  src="/avatar.png"
                  icon={<UserOutlined />}
                  className="shrink-0"
                />

                <div className="text-left mr-2">
                  <p className="text-sm font-medium leading-tight text-foreground">
                    Maevy Marvella
                  </p>
                  <p className="text-xs leading-tight text-muted">
                    maevymrvlla@gmail.com
                  </p>
                </div>

                <div className="border border-border p-0.5 rounded-lg text-muted hover:bg-surface">
                  <ChevronDown className="w-5 h-5" />
                </div>
              </button>
            </Dropdown>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-surface p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
