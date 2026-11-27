import "./page-banner.css";

export function PageBanner({ title }: { title: string }) {
  return (
    <section className="page-banner">
      <h1 className="page-banner-title">
        <span>{title}</span>
      </h1>
    </section>
  );
}
