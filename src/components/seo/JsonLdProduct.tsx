import { Product } from "@/types/product";
import { STORE_CONFIG } from "@/lib/constants";

interface JsonLdProductProps {
  product: Product;
}

export function JsonLdProduct({ product }: JsonLdProductProps) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description,
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: STORE_CONFIG.name,
    },
    offers: {
      "@type": "Offer",
      url: `https://alburhanstore.pk/products/${product.slug}`,
      priceCurrency: "PKR",
      price: product.price,
      priceValidUntil: "2026-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: STORE_CONFIG.fullName,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
