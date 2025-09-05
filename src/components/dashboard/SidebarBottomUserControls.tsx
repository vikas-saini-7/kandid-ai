"use client";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, Home, LogOut, PlusCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";

const SidebarBottomUserControls = () => {
  const { data: session } = useSession();
  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut();
    // redirect to homepage or login page
    router.push("/");
  }
  return (
    <div className="">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center w-full px-2 py-1 rounded-md cursor-pointer hover:bg-accent">
            {/* Left Section */}
            <div className="flex items-center gap-2 flex-1">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                  className="rounded-full object-cover"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <div>
                <span className="text-sm font-medium">
                  {session?.user?.name}
                </span>
                <p className="text-xs text-muted-foreground">
                  {session?.user?.email}
                </p>
              </div>
            </div>

            {/* Right Section */}
            <ChevronsUpDown className="text-muted-foreground w-4 h-4" />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          {/* <DropdownMenuSeparator /> */}
          <Link href="/profile">
            <DropdownMenuItem>Profile</DropdownMenuItem>
          </Link>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="text-red-500" />
            <span className="text-red-500">Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SidebarBottomUserControls;
