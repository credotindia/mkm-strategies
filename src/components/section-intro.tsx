import { notFound } from "next/navigation";
import { PageBanner } from "@/components/page-banner";
import { mainNav } from "@/config/navigation";

export function SectionIntro({ href }: { href: string }) {
  const item = mainNav.find((entry) => entry.href === href);
  if (!item) notFound();

  return (
    <>
      <PageBanner title={item.label} />
      <p className="page-x mt-10 pb-15 text-center text-lg md:pb-20 lg:pb-25">{item.intro}</p>
    </>
  );
}
