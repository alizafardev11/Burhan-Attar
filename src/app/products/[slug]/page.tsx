import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { PRODUCTS } from "@/data/products";
import { formatPKR, calculateDiscountPercentage } from "@/lib/utils";
import { JsonLdProduct } from "@/components/seo/JsonLdProduct";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailInteractive } from "./ProductDetailInteractive";
import { STORE_CONFIG } from "@/lib/constants";
import { ChevronRight, ShieldCheck, Truck, RotateCcw } from "lucide-react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);
  if (!product) return {};

  return {
    title: `${product.name} | ${STORE_CONFIG.name}`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  };
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const product = PRODUCTS.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);


  return (
    <>
      <JsonLdProduct product={product} />

      <div className="py-8 bg-stone-50 font-sans min-h-screen">
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb Navigation */}
          <nav className="flex items-center gap-2 text-xs text-stone-500 mb-6 flex-wrap">
            <Link href="/" className="hover:text-emerald-900 transition">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/products" className="hover:text-emerald-900 transition">
              Products
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href={`/category/${product.category}`}
              className="hover:text-emerald-900 capitalize transition"
            >
              {product.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="font-semibold text-stone-900 truncate max-w-xs">
              {product.name}
            </span>
          </nav>

          {/* Main Product Layout */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden p-6 sm:p-10 mb-12">
            <ProductDetailInteractive product={product} />
          </div>

          {/* Related Products Section */}
          {relatedProducts.length > 0 && (
            <div className="space-y-6">
              <div className="border-b border-stone-200 pb-4">
                <h3 className="text-2xl font-bold font-serif text-stone-900">
                  Related Products You May Like
                </h3>
                <p className="text-xs text-stone-600">
                  More handcrafted items in {product.category} category.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((rel) => (
                  <ProductCard key={rel.id} product={rel} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
