import Link from "next/link";
import ProductCard from "@/app/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            こだわりの商品を、<br className="hidden sm:block" />
            あなたのもとへ。
          </h1>
          <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">
            電子機器からファッション、食品、インテリアまで。厳選された高品質な商品をお届けします。
          </p>
          <Link
            href="/products"
            className="inline-block bg-white text-indigo-600 font-bold text-lg px-10 py-4 rounded-2xl hover:bg-indigo-50 transition-colors shadow-lg"
          >
            商品一覧を見る →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { icon: "🚚", title: "送料無料", desc: "5,000円以上のご注文で送料無料" },
              { icon: "🔄", title: "30日返品保証", desc: "ご満足いただけない場合はご返品可能" },
              { icon: "🔒", title: "安心・安全", desc: "SSL暗号化による安全なお買い物" },
            ].map((f) => (
              <div key={f.title} className="flex flex-col items-center gap-2">
                <span className="text-4xl">{f.icon}</span>
                <h3 className="font-bold text-gray-800">{f.title}</h3>
                <p className="text-gray-500 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-800">おすすめ商品</h2>
          <Link href="/products" className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
            すべて見る →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
