import HeroSection from "@/components/HeroSection";
import ShopPage from "./shop/page";
import ContactPage from "./contact/page";


export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black flex flex-col">
<HeroSection/>
<ShopPage/>
<ContactPage/>
</main>
  );
}
