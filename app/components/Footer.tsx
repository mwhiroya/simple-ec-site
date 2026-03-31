export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">ShopNext</h3>
            <p className="text-sm leading-relaxed">
              厳選された高品質な商品をお届けする、シンプルで使いやすいオンラインショップです。
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">カテゴリ</h4>
            <ul className="space-y-2 text-sm">
              <li>電子機器</li>
              <li>ファッション</li>
              <li>食品</li>
              <li>インテリア</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">サポート</h4>
            <ul className="space-y-2 text-sm">
              <li>よくある質問</li>
              <li>配送について</li>
              <li>返品・交換</li>
              <li>お問い合わせ</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>&copy; 2026 ShopNext. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
