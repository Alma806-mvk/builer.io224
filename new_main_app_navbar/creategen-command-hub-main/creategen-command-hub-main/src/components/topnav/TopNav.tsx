import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CommandMenu from "./CommandMenu";
import {
  Bell,
  Brain,
  Calendar,
  CreditCard,
  HelpCircle,
  History,
  Image as ImageIcon,
  LineChart,
  LogOut,
  Rocket,
  Settings,
  Sparkles,
  User,
  Wand2,
  Youtube,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuStyles = "text-sm font-medium tracking-wide opacity-90 hover:opacity-100 transition";

const TopNav = () => {
  // Temporary mocked state — wire to auth/billing later
  const [plan] = useState<"free" | "pro">("free");
  const [credits] = useState<number>(120);
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "glass-surface border-b border-[hsl(var(--border))]/50",
          "shadow-glass"
        )}
      >
        <div className="container flex h-16 items-center justify-between">
          {/* Left: Grouped Menus */}
          <div className="flex items-center gap-2">
            <Link to="/" className="mr-3 select-none">
              <span className="text-base font-semibold tracking-tight text-[hsl(var(--nav-foreground))]">CreateGen</span>
            </Link>

            {/* CREATE */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(menuStyles, "text-[hsl(var(--nav-foreground))]")}>CREATE</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="glass-popover z-50 min-w-[14rem]">
                <DropdownMenuLabel className="opacity-70">Create</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Rocket className="mr-2 h-4 w-4" /> Studio Hub
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Wand2 className="mr-2 h-4 w-4" /> Generator
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" /> Canvas
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Sparkles className="mr-2 h-4 w-4" /> Creativity
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <ImageIcon className="mr-2 h-4 w-4" /> Thumbnails
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* INTELLIGENCE */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(menuStyles, "text-[hsl(var(--nav-foreground))]")}>INTELLIGENCE</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="glass-popover z-50 min-w-[14rem]">
                <DropdownMenuLabel className="opacity-70">Intelligence</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LineChart className="mr-2 h-4 w-4" /> Trends
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Youtube className="mr-2 h-4 w-4" /> YT Analysis
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Brain className="mr-2 h-4 w-4" /> Strategy
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* PLANNING */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(menuStyles, "text-[hsl(var(--nav-foreground))]")}>PLANNING</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="glass-popover z-50 min-w-[14rem]">
                <DropdownMenuLabel className="opacity-70">Planning</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Calendar className="mr-2 h-4 w-4" /> Calendar
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <History className="mr-2 h-4 w-4" /> History
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LineChart className="mr-2 h-4 w-4" /> YT Stats
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Center: Command Palette trigger/search */}
          <div className="hidden md:flex md:min-w-[420px] lg:min-w-[520px]">
            <button
              onClick={() => setOpen(true)}
              className="flex w-full items-center gap-3 rounded-md border border-[hsl(var(--border))]/50 bg-transparent px-3 py-2 text-sm text-[hsl(var(--nav-foreground))] opacity-90 transition hover:opacity-100"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="opacity-70"><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/></svg>
              <span className="flex-1 text-left">Search your studio...</span>
              <kbd className="kbd">Ctrl K</kbd>
            </button>
          </div>

          {/* Right: Utilities */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-[hsl(var(--nav-foreground))]">
              <HelpCircle />
            </Button>
            <Button variant="ghost" size="icon" className="text-[hsl(var(--nav-foreground))]">
              <Bell />
            </Button>

            <Badge variant="secondary" className="hidden sm:inline-flex border border-[hsl(var(--border))]/50 bg-transparent text-[hsl(var(--nav-foreground))]">
              {credits} Credits
            </Badge>

            {/* Profile */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="rounded-full border border-[hsl(var(--border))]/50 p-[2px]">
                  <Avatar>
                    <AvatarImage src="" alt="User" />
                    <AvatarFallback>CG</AvatarFallback>
                  </Avatar>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="glass-popover z-50 min-w-[12rem]">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" /> Account Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <CreditCard className="mr-2 h-4 w-4" /> Billing
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {plan === "free" && (
              <Button variant="gradient" className="ml-1">Upgrade to Pro</Button>
            )}
          </div>
        </div>
      </nav>

      {/* Command Menu */}
      <CommandMenu open={open} onOpenChange={setOpen} />
    </header>
  );
};

export default TopNav;
