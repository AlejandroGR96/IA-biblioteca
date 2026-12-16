import {
  Activity,
  Atom,
  BookOpen,
  CloudDrizzle,
  CloudMoon,
  Coffee,
  Columns3,
  Compass,
  Droplet,
  Feather,
  Flower,
  Flower2,
  Heart,
  History,
  Hourglass,
  Landmark,
  Mail,
  MailOpen,
  MessageSquareQuote,
  Moon,
  MoonStar,
  Palette,
  ScrollText,
  Signpost,
  Sparkles,
  Sprout,
  Sun,
  Sunrise,
  Telescope,
  TrainFront,
  TreeDeciduous,
  Users,
  type LucideIcon,
} from "lucide-react";

import type { Book, BookIcon } from "@/data/books";
import { cn } from "@/lib/utils";

export const BOOK_ICONS: Record<BookIcon, LucideIcon> = {
  "cloud-moon": CloudMoon,
  sparkles: Sparkles,
  "mail-open": MailOpen,
  hourglass: Hourglass,
  tree: TreeDeciduous,
  coffee: Coffee,
  columns: Columns3,
  flower: Flower,
  palette: Palette,
  book: BookOpen,
  users: Users,
  quote: MessageSquareQuote,
  compass: Compass,
  history: History,
  "moon-star": MoonStar,
  sunrise: Sunrise,
  feather: Feather,
  sun: Sun,
  droplet: Droplet,
  heart: Heart,
  landmark: Landmark,
  scroll: ScrollText,
  signpost: Signpost,
  atom: Atom,
  activity: Activity,
  flower2: Flower2,
  telescope: Telescope,
  moon: Moon,
  mail: Mail,
  train: TrainFront,
  sprout: Sprout,
  "cloud-drizzle": CloudDrizzle,
};

export function BookCover({ book, size = "sm" }: { book: Book; size?: "sm" | "lg" }) {
  const Icon = BOOK_ICONS[book.icon];
  const large = size === "lg";
  return (
    <div
      className={cn(
        "book-cover",
        large
          ? "book-cover-lg min-h-[360px] rounded-2xl p-8 shadow-lift"
          : "h-[225px] border-b border-coffee-dark/10 p-5",
      )}
      style={{
        backgroundImage: `linear-gradient(145deg, var(--${book.tone1}) 0%, var(--${book.tone2}) 100%)`,
      }}
    >
      {!large && <span className="book-spine" aria-hidden />}
      <div className="relative z-[1] text-[0.78rem] font-semibold uppercase tracking-wider text-ink/80">
        {book.author}
      </div>
      <div className={cn("relative z-[1] my-auto", large ? "py-3" : "py-2")}>
        <Icon
          className={cn("mx-auto text-coffee-dark", large ? "mb-3 size-14" : "mb-2 size-8")}
          strokeWidth={1.5}
          aria-hidden
        />
        <div
          className={cn(
            "font-serif-display font-bold leading-tight text-ink",
            large ? "text-2xl" : "text-[1.08rem]",
          )}
        >
          {book.title}
        </div>
      </div>
      <div
        className={cn(
          "relative z-[1] tracking-[0.12em] text-ink/60",
          large ? "text-xs" : "text-[0.68rem]",
        )}
      >
        {large ? "BIBLIOTECA CALMA & LETRAS" : "CALMA & LETRAS"}
      </div>
    </div>
  );
}
