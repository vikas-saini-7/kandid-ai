import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronsUpDown, Home, PlusCircle } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useSession } from "@/lib/auth-client";

const SidebarChangeProfile = () => {
  const { data: session } = useSession();
  return (
    <div className="my-4">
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
                <p className="text-xs text-muted-foreground">Personal</p>
              </div>
            </div>

            {/* Right Section */}
            <ChevronsUpDown className="text-muted-foreground w-4 h-4" />
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56">
          <DropdownMenuItem>NA</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>NA</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <PlusCircle className="text-blue-500" />
            <span className="text-blue-500">Add Profile</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default SidebarChangeProfile;
