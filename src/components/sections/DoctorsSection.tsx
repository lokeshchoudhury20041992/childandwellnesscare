import Image from "next/image";
import Link from "next/link";
import { DOCTORS } from "@/data/home-content";

/**
 * Matches Skin Laundry's warm-cream editorial showcase ("More Results. More You."):
 * Soft blush tint #FDF1EC, centered light serif H2, sharp 0px-radius 1:1 paired portraits,
 * crisp dark navy CTA.
 */
export function DoctorsSection() {
  return (
    <section
      id="doctors"
      aria-labelledby="doctors-heading"
      className="w-full bg-blush py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[600px] text-center">
          <h2
            id="doctors-heading"
            className="font-display text-[36px] leading-[1.03] font-light text-navy"
          >
            Experienced Specialists. Calm Guidance.
          </h2>
          <p className="mt-3 text-[16px] leading-[24px] text-navy-muted">
            Two senior specialists caring for newborns, children, adolescents, and adults
            across Newtown and Kolkata.
          </p>
        </div>

        {/* Paired 1:1 square cards mirroring Skin Laundry's Before/After pair width & geometry */}
        <div className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 gap-8 md:grid-cols-2 md:gap-6">
          {DOCTORS.map((doc) => (
            <article key={doc.id} className="flex flex-col bg-white">
              <div className="relative aspect-square w-full overflow-hidden bg-sky/40">
                <Image
                  src={doc.photo}
                  alt={doc.photoAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 445px"
                  className={`object-cover ${doc.photoPosition ?? "object-top"}`}
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="text-[18px] leading-[24px] font-medium text-navy">
                    {doc.name}
                  </h3>
                  <p className="mt-1 text-[13px] leading-[20px] text-navy-muted">
                    {doc.role}
                  </p>
                  <p className="mt-1 text-[12px] leading-[18px] text-navy/80">
                    {doc.qualifications} &middot; {doc.experience} experience
                  </p>
                  <p className="mt-4 text-[14px] leading-[22px] text-navy-muted">
                    {doc.bio}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <Link
                    href="/doctors"
                    className="text-[13px] font-normal text-navy underline decoration-navy/40 underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    View Profile
                  </Link>
                  <Link
                    href="/book"
                    className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-navy px-5 text-[13px] font-normal text-white transition-colors hover:bg-navy-hover"
                  >
                    Book Visit
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
