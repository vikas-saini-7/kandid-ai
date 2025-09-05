"use client";
import { useSession } from "@/lib/auth-client";
import React from "react";

const page = () => {
  const { data: session } = useSession();
  return (
    <div className="p-4">
      <h1 className="text-2xl">Welcome, {session?.user?.name}</h1>
    </div>
  );
};

export default page;
