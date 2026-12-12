import ScrollToTop from "@/components/site/ScrollToTop";
import SmoothScroll from "@/components/site/SmoothScroll";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      {children}
      <ScrollToTop />
    </>
  );
}
