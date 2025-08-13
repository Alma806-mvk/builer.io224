import { useEffect } from "react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Brain,
  Calendar,
  FileBox,
  History,
  Image as ImageIcon,
  LineChart,
  Rocket,
  Sparkles,
  Wand2,
  Youtube,
} from "lucide-react";

interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CommandMenu = ({ open, onOpenChange }: CommandMenuProps) => {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [open, onOpenChange]);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search your studio..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Create">
          <CommandItem>
            <Rocket className="mr-2" /> Studio Hub
          </CommandItem>
          <CommandItem>
            <Wand2 className="mr-2" /> Generator
          </CommandItem>
          <CommandItem>
            <Sparkles className="mr-2" /> Creativity
          </CommandItem>
          <CommandItem>
            <ImageIcon className="mr-2" /> Thumbnails
          </CommandItem>
          <CommandItem>
            <FileBox className="mr-2" /> Canvas
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Intelligence">
          <CommandItem>
            <LineChart className="mr-2" /> Trends
          </CommandItem>
          <CommandItem>
            <Youtube className="mr-2" /> YT Analysis
          </CommandItem>
          <CommandItem>
            <Brain className="mr-2" /> Strategy
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Planning">
          <CommandItem>
            <Calendar className="mr-2" /> Calendar
          </CommandItem>
          <CommandItem>
            <History className="mr-2" /> History
          </CommandItem>
          <CommandItem>
            <LineChart className="mr-2" /> YT Stats
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
};

export default CommandMenu;
