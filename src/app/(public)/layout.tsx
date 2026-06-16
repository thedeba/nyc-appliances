import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCallButton from "@/components/StickyCallButton";
import { getServices, getBoroughs, getBrands, getBusiness } from "@/lib/db";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [services, boroughs, brands, business] = await Promise.all([
    getServices(),
    getBoroughs(),
    getBrands(),
    getBusiness(),
  ]);

  return (
    <>
      <Header
        services={services}
        boroughs={boroughs}
        brands={brands}
        business={business || undefined}
      />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer
        services={services}
        boroughs={boroughs}
        brands={brands}
        business={business || undefined}
      />
      <StickyCallButton business={business || undefined} />
    </>
  );
}
