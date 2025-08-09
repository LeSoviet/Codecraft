import Header from "@/components/Header";
import Pricing from "@/components/Pricing";

const PricingPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Pricing />
      </main>
    </div>
  );
};

export default PricingPage;