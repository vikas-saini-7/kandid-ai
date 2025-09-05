"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import LoginForm from "@/components/auth/LoginForm";
import SignupForm from "@/components/auth/SignupForm";

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b">
      {/* Left: Logo */}
      <div className="text-xl font-bold">LOGO</div>

      {/* Right: Buttons */}
      <div className="flex gap-2">
        {/* Login Modal */}
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Login</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Login</DialogTitle>
              <DialogDescription>
                Enter your credentials to access your account.
              </DialogDescription>
            </DialogHeader>
            <LoginForm />
          </DialogContent>
        </Dialog>

        {/* Signup Modal */}
        <Dialog>
          <DialogTrigger asChild>
            <Button>Signup</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Signup</DialogTitle>
              <DialogDescription>
                Create a new account to get started.
              </DialogDescription>
            </DialogHeader>
            <SignupForm />
          </DialogContent>
        </Dialog>
      </div>
    </header>
  );
};

export default Header;
