import { Calendar, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

/**
 * Fixed mobile bottom bar required by project brief: Call · WhatsApp · Book.
 * Clean sharp editorial styling matching Skin Laundry (zero shadows/gradients/emoji).
 */
export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden"
      role="region"
      aria-label="Quick clinic actions"
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={CLINIC_CONFIG.phones.primary.tel}
          className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-navy/25 bg-white text-[13px] font-medium text-navy transition-colors hover:bg-sky"
        >
          <Phone className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={CLINIC_CONFIG.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-navy/25 bg-sky text-[13px] font-medium text-navy transition-colors hover:bg-sky-accent/60"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" colored={true} />
          <span>WhatsApp</span>
        </a>
        <a
          href="/book"
          className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-[4px] bg-navy text-[13px] font-medium text-white transition-colors hover:bg-navy-hover"
        >
          <Calendar className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
          <span>Book</span>
        </a>
      </div>
    </div>
  );
}
