import { PageBannerFlag } from "@/components/page-banner-flag";
import "./page-banner.css";

export function PageBanner({ title, compact }: { title: string; compact?: boolean }) {
  return (
    <section className={compact ? "page-banner is-compact" : "page-banner"}>
      <PageBannerFlag />
      <h1 className="page-banner-title">
        <span>{title}</span>
      </h1>
    </section>
  );
}
