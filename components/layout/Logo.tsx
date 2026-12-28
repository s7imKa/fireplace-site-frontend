import Link from "next/link";
import { cn } from "@/lib/format";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="FireHome — на головну"
      className={cn("inline-flex items-center gap-3 text-lg font-light tracking-[0.01em] text-bright sm:text-[22px]", className)}
    >
      <svg viewBox="245 178 792 917" aria-hidden="true" className="h-[35px] w-[30px] shrink-0">
        <path
          d="M810 363 665 218Q640 193 615 218L282 549Q271 560 271 576V955Q271 992 307 992H827M791 259V203H892V539M892 448 1000 556Q1011 567 1011 582V1031Q1011 1070 974 1070H927M407 671C455 585 545 533 639 533 780 533 891 636 891 765V913H428"
          fill="none"
          stroke="currentColor"
          strokeWidth="35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M633 602C672 620 694 664 694 706 694 728 690 745 682 762 700 754 712 735 714 710 736 738 757 775 757 810 757 850 733 885 697 885H690C697 876 701 864 701 850 701 800 655 800 655 737 647 750 644 760 645 771 647 795 660 808 660 834 660 848 655 861 647 872 644 840 606 838 606 786 606 782 607 778 608 773 592 790 579 812 579 840 579 858 584 873 593 885H573C538 885 515 855 515 819 515 797 523 777 537 760 537 778 541 791 552 802 545 745 590 718 596 667 607 685 610 705 605 729 628 705 642 672 642 640 642 627 639 614 633 602Z"
          className="fill-flame"
        />
      </svg>
      FireHome
    </Link>
  );
}
