export type Category = "電子機器" | "ファッション" | "食品" | "インテリア";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  rating: number;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "ワイヤレスイヤホン Pro",
    price: 12800,
    category: "電子機器",
    description: "高音質ノイズキャンセリング搭載。最大30時間再生可能。",
    image: "https://picsum.photos/seed/earphone/400/300",
    rating: 4.5,
    stock: 23,
  },
  {
    id: 2,
    name: "スマートウォッチ Series X",
    price: 34900,
    category: "電子機器",
    description: "健康管理・通知機能・GPS搭載の多機能スマートウォッチ。",
    image: "https://picsum.photos/seed/watch/400/300",
    rating: 4.7,
    stock: 12,
  },
  {
    id: 3,
    name: "メカニカルキーボード",
    price: 8980,
    category: "電子機器",
    description: "タクタイル青軸採用。打鍵感が心地よいコンパクトキーボード。",
    image: "https://picsum.photos/seed/keyboard/400/300",
    rating: 4.3,
    stock: 45,
  },
  {
    id: 4,
    name: "オーバーサイズTシャツ",
    price: 3200,
    category: "ファッション",
    description: "コットン100%。トレンドのオーバーサイズシルエット。",
    image: "https://picsum.photos/seed/tshirt/400/300",
    rating: 4.1,
    stock: 80,
  },
  {
    id: 5,
    name: "レザースニーカー",
    price: 15600,
    category: "ファッション",
    description: "本革使用のクリーンなデザイン。どんなコーデにも合わせやすい。",
    image: "https://picsum.photos/seed/sneaker/400/300",
    rating: 4.6,
    stock: 18,
  },
  {
    id: 6,
    name: "ミニマルバックパック",
    price: 7800,
    category: "ファッション",
    description: "15インチノートPC対応。撥水加工済みの軽量デイパック。",
    image: "https://picsum.photos/seed/backpack/400/300",
    rating: 4.4,
    stock: 32,
  },
  {
    id: 7,
    name: "有機抹茶パウダー 100g",
    price: 1480,
    category: "食品",
    description: "京都産の最高級有機抹茶。まろやかな甘みと豊かな風味。",
    image: "https://picsum.photos/seed/matcha/400/300",
    rating: 4.8,
    stock: 150,
  },
  {
    id: 8,
    name: "クラフトチョコレートセット",
    price: 2800,
    category: "食品",
    description: "世界各地のカカオを使用した5種類のビーントゥバーチョコレート。",
    image: "https://picsum.photos/seed/chocolate/400/300",
    rating: 4.9,
    stock: 60,
  },
  {
    id: 9,
    name: "スペシャルティコーヒー豆 200g",
    price: 1980,
    category: "食品",
    description: "エチオピア産シングルオリジン。フルーティな香りと酸味が特徴。",
    image: "https://picsum.photos/seed/coffee/400/300",
    rating: 4.6,
    stock: 75,
  },
  {
    id: 10,
    name: "北欧デザイン アロマキャンドル",
    price: 3600,
    category: "インテリア",
    description: "大豆ワックス使用。ラベンダー＆バニラの癒しの香り。",
    image: "https://picsum.photos/seed/candle/400/300",
    rating: 4.5,
    stock: 40,
  },
  {
    id: 11,
    name: "マット陶器フラワーベース",
    price: 5200,
    category: "インテリア",
    description: "職人手作りのシンプルモダンな一輪挿し。どんな植物も引き立てる。",
    image: "https://picsum.photos/seed/vase/400/300",
    rating: 4.3,
    stock: 20,
  },
  {
    id: 12,
    name: "ウォールクロック ウッド",
    price: 4800,
    category: "インテリア",
    description: "天然木フレームの静音壁掛け時計。無音ムーブメント採用。",
    image: "https://picsum.photos/seed/clock/400/300",
    rating: 4.7,
    stock: 15,
  },
];

export const categories: Category[] = ["電子機器", "ファッション", "食品", "インテリア"];
