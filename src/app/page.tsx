"use client";

import { useState } from "react";
import Layout from "@/components/Layout/Layout";
import { HeroBanner, NewsSection, ProductsSection, Footer } from "@/components";
import { SearchConfig } from "@/types";
import {
  heroData,
  newsData,
  productsData,
  footerData,
  searchConfigs,
} from "@/data";

export default function HomePage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSearch = (query: string) => {
    console.log("Search query:", query);
    // Implement search logic here
  };

  const handleMenuToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const productsSearchConfig: SearchConfig = {
    placeholder: searchConfigs.products.placeholder,
    onSearch: handleSearch,
  };

  return (
    <Layout
      sidebarOpen={sidebarOpen}
      onSidebarClose={() => setSidebarOpen(false)}
      onMenuToggle={handleMenuToggle}
    >
      <HeroBanner
        title={heroData.title}
        backgroundImage={heroData.backgroundImage}
        buttons={heroData.buttons}
      />

      <NewsSection title={newsData.title} items={newsData.items} />

      <ProductsSection
        title={productsData.title}
        searchConfig={productsSearchConfig}
        categories={productsData.categories}
      />

      <Footer
        copyright={footerData.copyright}
        disclaimer={footerData.disclaimer}
      />
    </Layout>
  );
}
