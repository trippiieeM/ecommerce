import type { Product } from './types';

export const products: Product[] = [
  {
    id: 'ergonomic-chair',
    name: 'Ergonomic Office Chair',
    description: 'Supportive and comfortable for long work hours.',
    longDescription:
      'Experience ultimate comfort and support with our ergonomic office chair. Designed with adjustable lumbar support, armrests, and height, it promotes healthy posture and reduces strain during long work hours. The breathable mesh back keeps you cool, while the high-density foam seat provides lasting comfort.',
    price: 299.99,
    image: 'ergonomic-chair',
    category: 'Furniture',
  },
  {
    id: 'wireless-headphones',
    name: 'Wireless Headphones',
    description: 'High-fidelity sound with noise cancellation.',
    longDescription:
      'Immerse yourself in pure audio with these wireless headphones. Featuring advanced noise-cancellation technology and high-fidelity drivers, you can enjoy crystal-clear music and calls. With up to 30 hours of battery life and a comfortable, lightweight design, they are perfect for travel, work, or leisure.',
    price: 199.99,
    image: 'wireless-headphones',
    category: 'Electronics',
  },
  {
    id: 'smart-watch',
    name: 'Smart Watch',
    description: 'Track your fitness and stay connected on the go.',
    longDescription:
      "Stay on top of your health and notifications with our sleek smart watch. It tracks your heart rate, steps, sleep, and workouts. Receive calls, texts, and app alerts directly on your wrist. With a vibrant display and customizable faces, it's the perfect blend of style and functionality.",
    price: 249.0,
    image: 'smart-watch',
    category: 'Electronics',
  },
  {
    id: 'minimalist-desk',
    name: 'Minimalist Desk',
    description: 'A clean and modern workspace solution.',
    longDescription:
      'Create a focused and stylish workspace with our minimalist desk. Its spacious surface provides ample room for your computer and accessories, while the sturdy steel frame ensures stability. The simple, clean design complements any modern home or office decor.',
    price: 179.5,
    image: 'minimalist-desk',
    category: 'Furniture',
  },
  {
    id: 'ceramic-vase-set',
    name: 'Ceramic Vase Set',
    description: 'Elegant vases to beautify your home.',
    longDescription:
      'Add a touch of elegance to your home with this set of three ceramic vases. With their modern, minimalist design and matte finish, they are perfect for displaying fresh flowers, dried botanicals, or as standalone decorative pieces. Each vase features a unique shape for a coordinated yet distinct look.',
    price: 45.99,
    image: 'ceramic-vase-set',
    category: 'Home Goods',
  },
  {
    id: 'portable-speaker',
    name: 'Portable Speaker',
    description: 'Compact and powerful sound for any adventure.',
    longDescription:
      "Take your music anywhere with this portable Bluetooth speaker. Despite its compact size, it delivers surprisingly powerful and clear sound. It's water-resistant and has a durable design, making it ideal for outdoor adventures, parties, or just relaxing at home. Enjoy up to 12 hours of playtime on a single charge.",
    price: 79.99,
    image: 'portable-speaker',
    category: 'Electronics',
  },
  {
    id: 'led-desk-lamp',
    name: 'LED Desk Lamp',
    description: 'Adjustable brightness and color temperature.',
    longDescription:
      'Illuminate your workspace with this versatile LED desk lamp. It offers multiple brightness levels and color temperature modes, allowing you to customize the lighting for reading, working, or relaxing. The flexible design lets you direct light exactly where you need it. It also includes a convenient USB charging port for your devices.',
    price: 39.99,
    image: 'led-desk-lamp',
    category: 'Home Goods',
  },
  {
    id: 'cotton-throw-blanket',
    name: 'Cotton Throw Blanket',
    description: 'Cozy, soft, and stylish for any room.',
    longDescription:
      'Snuggle up with this incredibly soft 100% cotton throw blanket. Its lightweight and breathable weave makes it perfect for year-round use. The textured design and fringe details add a touch of style to your sofa, bed, or favorite armchair. Available in a variety of modern colors to match your decor.',
    price: 55.0,
    image: 'cotton-throw-blanket',
    category: 'Home Goods',
  },
  {
    id: 'vr-headset',
    name: 'VR Headset',
    description: 'Step into new worlds with immersive VR.',
    longDescription:
      'Explore virtual worlds, play immersive games, and experience entertainment like never before with our VR headset. High-resolution lenses and integrated spatial audio create a truly believable experience. The ergonomic design ensures comfort even during long sessions.',
    price: 399.0,
    image: 'vr-headset',
    category: 'Electronics',
  },
  {
    id: 'modern-sofa',
    name: 'Modern Sofa',
    description: 'Sleek design with deep, comfortable seating.',
    longDescription:
      'Anchor your living room with this stylish modern sofa. It features a clean silhouette, durable fabric, and deep, plush cushions for ultimate comfort. The solid wood frame provides a sturdy foundation, making it a lasting centerpiece for your home. Perfect for movie nights, entertaining guests, or lounging.',
    price: 899.99,
    image: 'modern-sofa',
    category: 'Furniture',
  },
  {
    id: 'coffee-maker',
    name: 'Drip Coffee Maker',
    description: 'Brew up to 12 cups of delicious coffee.',
    longDescription:
      'Start your day right with a perfectly brewed pot of coffee. This 12-cup drip coffee maker is programmable, so you can wake up to the smell of fresh coffee. The brew-pause feature lets you pour a cup mid-brew, and the warming plate keeps your coffee hot. Its simple controls and sleek design make it a great addition to any kitchen.',
    price: 65.0,
    image: 'coffee-maker',
    category: 'Home Goods',
  },
  {
    id: 'yoga-mat',
    name: 'Eco-Friendly Yoga Mat',
    description: 'Non-slip surface for a stable practice.',
    longDescription:
      'Enhance your yoga practice with our eco-friendly mat. Made from sustainable materials, it provides excellent grip and cushioning for stability and comfort in any pose. The non-slip surface ensures safety, while its lightweight design makes it easy to carry to the studio or park. A carrying strap is included.',
    price: 49.99,
    image: 'yoga-mat',
    category: 'Home Goods',
  },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};
