"use client";
import React from "react";
import { SidebarTrigger } from "../ui/sidebar";
import HeaderBreadcrumb from "./HeaderBreadcrumb";

const Header = () => {
  return (
    <div className="w-full flex items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <span className="h-4 border"></span>
        <HeaderBreadcrumb />
      </div>
    </div>
  );
};

export default Header;
