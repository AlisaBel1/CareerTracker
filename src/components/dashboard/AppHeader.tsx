import { Link } from "react-router-dom";
import { CaretDown, Plus, SignOut, UserCircle } from "@phosphor-icons/react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/components/Logo";

type Props = {
  email: string | null;
  onAdd: () => void;
  onSignOut: () => void;
};

export function AppHeader({ email, onAdd, onSignOut }: Props) {
  const isGuest = email === null;

  return (
    <header className="container sticky top-0 z-30 pt-2 md:pt-4">
      <div className="flex items-center justify-between gap-4 rounded-2xl border bg-card/80 py-2 pl-3 pr-2 shadow-sm backdrop-blur-md md:pl-4">
        <Logo />

        <div className="flex items-center gap-2">
          {isGuest && (
            <Link to="/signin" className={buttonVariants({ variant: "ghost", size: "sm", className: "hidden sm:inline-flex" })}>
              Create account
            </Link>
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-1 px-2" aria-label="Account menu">
                <UserCircle size={20} aria-hidden />
                <span className="hidden max-w-[180px] truncate md:inline">{email ?? "Guest"}</span>
                <CaretDown aria-hidden />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60 rounded-xl">
              <DropdownMenuLabel className="caption-2 font-normal text-muted-foreground">
                {isGuest ? "Guest mode, saved in this browser" : `Signed in as ${email}`}
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {isGuest && (
                <DropdownMenuItem asChild>
                  <Link to="/signin">Create account to sync</Link>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onSelect={onSignOut}>
                <SignOut aria-hidden className="mr-2" />
                {isGuest ? "Leave guest mode" : "Sign out"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button size="sm" onClick={onAdd}>
            <Plus weight="bold" aria-hidden />
            <span className="hidden sm:inline">Add application</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
