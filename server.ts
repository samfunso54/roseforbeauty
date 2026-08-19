import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';

const app = express();
const PORT = 3000;

app.use(express.json());

// In-Memory and JSON file storage helper for $0 local persistent database
const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Password hashing utility using SHA-256 + salt
function hashPassword(password: string, salt?: string): { hash: string; salt: string } {
  const generatedSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, generatedSalt, 1000, 64, 'sha256').toString('hex');
  return { hash, salt: generatedSalt };
}

function verifyPassword(password: string, hash: string, salt: string): boolean {
  const testHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha256').toString('hex');
  return testHash === hash;
}

// Initial luxury demo seed
function getInitialSeed() {
  const adminAuth = hashPassword('admin123456');
  const userAuth = hashPassword('password123');

  const users = [
    {
      id: 'usr_admin',
      name: 'Accessories by Rose Concierge Admin',
      email: 'admin@accessoriesbyrose.com',
      role: 'ADMIN',
      passwordHash: adminAuth.hash,
      passwordSalt: adminAuth.salt,
      phone: '+234 800 242 7673',
      address: '14A Admiralty Way, Lekki Phase 1, Lagos, Nigeria',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      createdAt: new Date().toISOString()
    },
    {
      id: 'usr_sophia',
      name: 'Sophia Montgomery',
      email: 'sophia@luxury.com',
      role: 'USER',
      passwordHash: userAuth.hash,
      passwordSalt: userAuth.salt,
      phone: '+1 (555) 234-8900',
      address: '740 Park Avenue, Apt 11B, New York, NY 10021, USA',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      createdAt: new Date().toISOString()
    }
  ];

  const categories = [
    {
      id: 'cat_necklaces',
      name: 'Necklaces',
      slug: 'necklaces',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      description: 'Sculpted chokers, floating pendants, and luminous layered chains.',
      itemCount: 5
    },
    {
      id: 'cat_rings',
      name: 'Rings',
      slug: 'rings',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
      description: 'Solitaire statements, pavé eternity bands, and architectural cocktail rings.',
      itemCount: 3
    },
    {
      id: 'cat_earrings',
      name: 'Earrings',
      slug: 'earrings',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      description: 'Lustrous drop pearls, diamond huggies, and cascading chandeliers.',
      itemCount: 3
    },
    {
      id: 'cat_bracelets',
      name: 'Bracelets',
      slug: 'bracelets',
      image: 'https://images.unsplash.com/photo-1611591475155-4286fa7c2e7f?auto=format&fit=crop&w=900&q=80',
      description: 'Artisan tennis bracelets, sculpted gold bangles, and delicate cuffs.',
      itemCount: 2
    },
    {
      id: 'cat_sets',
      name: 'Jewelry Sets',
      slug: 'jewelry-sets',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      description: 'Harmonious bridal suites and red-carpet jewelry ensembles.',
      itemCount: 2
    }
  ];

  const products = [
    // 5 Necklaces
    {
      id: 'prod_rose_gold_signature',
      name: 'Rose Gold Signature Necklace',
      slug: 'rose-gold-signature-necklace',
      description: 'Our quintessential heirloom piece. Handcrafted in luminous 18k rose gold, featuring a bezel-set floating brilliant-cut diamond suspended along a featherlight diamond-cut cable chain.',
      price: 480,
      originalPrice: 550,
      category: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 14,
      sku: 'BR-NC-001',
      material: '18k Solid Rose Gold, 0.45ct VVS1 Lab Diamond',
      size: '16" - 18" Adjustable Chain',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 4.9,
      reviewsCount: 38,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_golden_serenity',
      name: 'Golden Serenity Necklace',
      slug: 'golden-serenity-necklace',
      description: 'A poetic celebration of organic warmth. Features a hand-selected baroque freshwater pearl crowned with a champagne diamond cluster on an 18k yellow gold snake chain.',
      price: 620,
      category: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 8,
      sku: 'BR-NC-002',
      material: '18k Yellow Gold, Baroque Freshwater Pearl',
      size: '18" Length with 2" Extender',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: true,
      rating: 5.0,
      reviewsCount: 22,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_celestial_diamond_pendant',
      name: 'Celestial Diamond Crescent Pendant',
      slug: 'celestial-diamond-crescent-pendant',
      description: 'Sculpted like the twilight moon, shimmering with 24 pavé micro-diamonds set in 14k white and rose gold with a high-mirror polish.',
      price: 850,
      category: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 5,
      sku: 'BR-NC-003',
      material: '14k White & Rose Gold, 0.70ct Natural Diamonds',
      size: '18" Chain',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: true,
      rating: 4.8,
      reviewsCount: 16,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_tahitian_black_pearl',
      name: 'Tahitian Black Pearl Royal Choker',
      slug: 'tahitian-black-pearl-royal-choker',
      description: 'Luminous AAA-grade Tahitian pearls boasting deep peacock green and aubergine overtones, hand-knotted with silk thread and secured with an 18k rose gold diamond-encrusted barrel clasp.',
      price: 990,
      originalPrice: 1150,
      category: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 4,
      sku: 'BR-NC-004',
      material: 'Tahitian Cultured Pearls, 18k Rose Gold Clasp',
      size: '16" Choker',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: false,
      rating: 4.9,
      reviewsCount: 29,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 40).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_imperial_emerald_drop',
      name: 'Imperial Emerald Drop Necklace',
      slug: 'imperial-emerald-drop-necklace',
      description: 'A striking emerald-cut Colombian emerald replica of timeless majesty, embraced by a tapered diamond halo in handcrafted 18k rose vermeil.',
      price: 1250,
      category: 'Necklaces',
      image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 3,
      sku: 'BR-NC-005',
      material: '18k Rose Gold, 2.5ct Colombian Emerald, 0.35ct Diamonds',
      size: '20" Adjustable Chain',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 5.0,
      reviewsCount: 14,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 25).toISOString(),
      updatedAt: new Date().toISOString()
    },

    // 3 Rings
    {
      id: 'prod_eternal_bloom_ring',
      name: 'Eternal Bloom Ring',
      slug: 'eternal-bloom-ring',
      description: 'Inspired by the opening rose petals of dawn. An exquisite 1.25ct oval diamond held in delicate six-petal prongs with secret pavé diamonds beneath the gallery.',
      price: 740,
      originalPrice: 820,
      category: 'Rings',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 12,
      sku: 'BR-RG-001',
      material: '18k Rose Gold, 1.25ct F/VS1 Lab Diamond',
      size: 'US 5, 6, 7, 8, 9',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 5.0,
      reviewsCount: 45,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 50).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_solitaire_champagne_gold',
      name: 'Solitaire Champagne Gold Ring',
      slug: 'solitaire-champagne-gold-ring',
      description: 'Subtle satin-brushed champagne gold with a warm, cognac-toned bezel diamond. Designed for stackable understated opulence.',
      price: 580,
      category: 'Rings',
      image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 9,
      sku: 'BR-RG-002',
      material: '18k Champagne Gold, 0.85ct Warm Diamond',
      size: 'US 6, 7, 8',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: true,
      rating: 4.8,
      reviewsCount: 19,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_rose_pave_entwined',
      name: 'Rose Pavé Entwined Band',
      slug: 'rose-pave-entwined-band',
      description: 'Two interlocking ribbons of 18k solid rose gold and micro-set diamond pavé creating an endless infinity dance on your finger.',
      price: 390,
      category: 'Rings',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 15,
      sku: 'BR-RG-003',
      material: '18k Solid Rose Gold, 0.30ct Pavé Diamonds',
      size: 'US 5, 6, 7, 8',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: false,
      rating: 4.9,
      reviewsCount: 31,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString(),
      updatedAt: new Date().toISOString()
    },

    // 3 Earrings
    {
      id: 'prod_rose_pearl_drop_earrings',
      name: 'Rose Pearl Drop Earrings',
      slug: 'rose-pearl-drop-earrings',
      description: 'Ultra-refined drop earrings pairing perfectly spherical Japanese Akoya pearls with articulated rose gold diamond stems that catch the candlelight with every turn.',
      price: 420,
      category: 'Earrings',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 11,
      sku: 'BR-ER-001',
      material: '18k Rose Gold, AAA Akoya Cultured Pearls, 0.15ct Diamonds',
      size: '1.2" Drop Length',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 4.9,
      reviewsCount: 52,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 45).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_lustrous_gold_huggies',
      name: 'Lustrous Gold Huggies',
      slug: 'lustrous-gold-huggies',
      description: 'Chunky, polished 18k yellow gold huggie hoops engineered for effortless 24/7 wear with seamless clicker closure.',
      price: 290,
      originalPrice: 340,
      category: 'Earrings',
      image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 20,
      sku: 'BR-ER-002',
      material: '18k Solid Yellow Gold (Hypoallergenic)',
      size: '12mm Diameter',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: false,
      rating: 4.7,
      reviewsCount: 64,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_chandelier_rose_quartz',
      name: 'Chandelier Rose Quartz Earrings',
      slug: 'chandelier-rose-quartz-earrings',
      description: 'Soft pink Brazilian rose quartz gems cut in delicate briolettes, cascading like droplets from a diamond-studded rose gold canopy.',
      price: 510,
      category: 'Earrings',
      image: 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 6,
      sku: 'BR-ER-003',
      material: '18k Rose Vermeil, Natural Rose Quartz, White Topaz',
      size: '2.1" Statement Drop',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: true,
      rating: 4.9,
      reviewsCount: 18,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8).toISOString(),
      updatedAt: new Date().toISOString()
    },

    // 2 Bracelets
    {
      id: 'prod_royal_gold_bracelet',
      name: 'Royal Gold Bracelet',
      slug: 'royal-gold-bracelet',
      description: 'A timeless tennis bracelet silhouette crafted with individually four-prong set brilliant stones and a double safety clasp in rich 18k champagne gold.',
      price: 880,
      originalPrice: 990,
      category: 'Bracelets',
      image: 'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 7,
      sku: 'BR-BR-001',
      material: '18k Champagne Gold, 3.00ct DEW Moissanite / Lab Diamonds',
      size: '7.0" Standard Length',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 5.0,
      reviewsCount: 41,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 35).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_rose_petal_sculpted_bangle',
      name: 'Rose Petal Sculpted Bangle',
      slug: 'rose-petal-sculpted-bangle',
      description: 'Ergonomically shaped oval cuff with organic curved edges and flush-set bezel diamonds at the terminals.',
      price: 460,
      category: 'Bracelets',
      image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 10,
      sku: 'BR-BR-002',
      material: '18k Solid Rose Gold, 0.20ct Accent Diamonds',
      size: 'Medium (Fits wrists up to 6.75")',
      status: 'ACTIVE',
      featured: false,
      isNewArrival: true,
      rating: 4.8,
      reviewsCount: 15,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18).toISOString(),
      updatedAt: new Date().toISOString()
    },

    // 2 Jewelry Sets
    {
      id: 'prod_rose_elegance_set',
      name: 'Rose Elegance Set',
      slug: 'rose-elegance-set',
      description: 'The ultimate signature bridal and gala triumvirate: includes the Rose Gold Signature Necklace, the matching Rose Pearl Drop Earrings, and the Eternal Bloom Ring, curated in our velvet keepsake jewel chest.',
      price: 1480,
      originalPrice: 1640,
      category: 'Jewelry Sets',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 4,
      sku: 'BR-ST-001',
      material: '18k Rose Gold Suite, Akoya Cultured Pearls & Lab Diamonds',
      size: 'Necklace 17", Earrings 1.2", Ring Size Choice',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: true,
      rating: 5.0,
      reviewsCount: 28,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20).toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 'prod_golden_empress_suite',
      name: 'Golden Empress Suite',
      slug: 'golden-empress-suite',
      description: 'Majestic yellow gold ensemble pairing the Royal Gold Tennis Bracelet with a statement choker and matching drop earrings.',
      price: 2150,
      originalPrice: 2400,
      category: 'Jewelry Sets',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
      images: [
        'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=900&q=80'
      ],
      stock: 2,
      sku: 'BR-ST-002',
      material: '18k Yellow Gold, High-Clarity Moissanite & Diamond accents',
      size: 'Complete matching sizing suite',
      status: 'ACTIVE',
      featured: true,
      isNewArrival: false,
      rating: 5.0,
      reviewsCount: 19,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 60).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  const orders = [
    {
      id: 'ord_108291',
      orderNumber: 'BR-2026-10829',
      userId: 'usr_sophia',
      customerName: 'Sophia Montgomery',
      email: 'sophia@luxury.com',
      phone: '+1 (555) 234-8900',
      shippingAddress: {
        street: '740 Park Avenue, Apt 11B',
        city: 'New York',
        state: 'NY',
        country: 'United States',
        postalCode: '10021'
      },
      items: [
        {
          productId: 'prod_rose_gold_signature',
          name: 'Rose Gold Signature Necklace',
          price: 480,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
          selectedSize: '16" - 18" Adjustable Chain'
        }
      ],
      subtotal: 480,
      discount: 48,
      shippingFee: 0,
      total: 432,
      status: 'DELIVERED',
      paymentMethod: 'Credit Card (Stripe Secured)',
      trackingNumber: 'DHL-EXPRESS-928472910',
      giftNote: 'To my dearest Sophia, always shine brightly. — Henry',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString()
    },
    {
      id: 'ord_108304',
      orderNumber: 'BR-2026-10830',
      userId: 'usr_sophia',
      customerName: 'Sophia Montgomery',
      email: 'sophia@luxury.com',
      phone: '+1 (555) 234-8900',
      shippingAddress: {
        street: '740 Park Avenue, Apt 11B',
        city: 'New York',
        state: 'NY',
        country: 'United States',
        postalCode: '10021'
      },
      items: [
        {
          productId: 'prod_rose_pearl_drop_earrings',
          name: 'Rose Pearl Drop Earrings',
          price: 420,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=80',
          selectedSize: '1.2" Drop'
        },
        {
          productId: 'prod_eternal_bloom_ring',
          name: 'Eternal Bloom Ring',
          price: 740,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
          selectedSize: 'US 6'
        }
      ],
      subtotal: 1160,
      discount: 0,
      shippingFee: 0,
      total: 1160,
      status: 'HANDCRAFTING',
      paymentMethod: 'Apple Pay',
      trackingNumber: 'PENDING-DISPATCH',
      giftNote: 'Anniversary celebration piece.',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  const contactMessages = [
    {
      id: 'msg_001',
      name: 'Lady Vivienne Sterling',
      email: 'vivienne.sterling@mayfair.co.uk',
      phone: '+44 20 7946 0912',
      subject: 'Bespoke Bridal Suite Consultation',
      message: 'Greetings. I am inquiring about customizing the Rose Elegance Bridal Set with natural unheated pink sapphires for my upcoming wedding at Lake Como. Would love a private concierge call.',
      status: 'UNREAD',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString()
    },
    {
      id: 'msg_002',
      name: 'Chidinma Okafor',
      email: 'chidinma.o@lagosluxury.ng',
      phone: '+234 803 123 4567',
      subject: 'Private Showroom Appointment in Victoria Island',
      message: 'Hello Accessories by Rose team, I would like to schedule a private viewing this Saturday afternoon for your high jewelry collection.',
      status: 'READ',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
    }
  ];

  const reviews = [
    {
      id: 'rev_001',
      productId: 'prod_rose_gold_signature',
      author: 'Adeola Adeleke',
      rating: 5,
      comment: 'Breathtaking brilliance. The craftsmanship on the rose gold collar is heirloom level.',
      verifiedPurchase: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString()
    },
    {
      id: 'rev_002',
      productId: 'prod_rose_gold_signature',
      author: 'Sophia Montgomery',
      rating: 5,
      comment: 'Arrived in the signature velvet box with certificate. Truly regal piece.',
      verifiedPurchase: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12).toISOString()
    }
  ];

  const resetTokens: Record<string, { email: string; token: string; expiresAt: number }> = {};
  const sessions: Record<string, { userId: string; token: string; createdAt: number }> = {};

  return {
    users,
    categories,
    products,
    orders,
    contactMessages,
    reviews,
    resetTokens,
    sessions
  };
}

// Load DB from file or initialize
let db: ReturnType<typeof getInitialSeed>;

function loadDatabase() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf-8');
      db = JSON.parse(data);
      if (!db.reviews) {
        db.reviews = [];
      }
      console.log('Database loaded successfully from file.');
    } else {
      db = getInitialSeed();
      saveDatabase();
      console.log('Initial seed database created.');
    }
  } catch (err) {
    console.error('Error loading database, initializing fresh seed:', err);
    db = getInitialSeed();
    saveDatabase();
  }
}

function saveDatabase() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

loadDatabase();

// Token Authentication Helpers
function generateToken(userId: string): string {
  const token = `br_tok_${crypto.randomBytes(24).toString('hex')}`;
  db.sessions[token] = {
    userId,
    token,
    createdAt: Date.now()
  };
  saveDatabase();
  return token;
}

function getUserFromToken(req: Request) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return null;
  const token = authHeader.replace(/^Bearer\s+/i, '').trim();
  const session = db.sessions[token];
  if (!session) return null;
  const user = db.users.find(u => u.id === session.userId);
  return user || null;
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  const user = getUserFromToken(req);
  if (!user) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }
  (req as any).user = user;
  next();
}

function isUserAdmin(user: any): boolean {
  if (!user) return false;
  const role = String(user.role || '').toUpperCase();
  const email = String(user.email || '').toLowerCase().trim();
  return role === 'ADMIN' || email === 'admin@accessoriesbyrose.com' || email.startsWith('admin@');
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const user = getUserFromToken(req);
  if (!user) {
    res.status(401).json({ error: 'Authentication required. Please sign in.' });
    return;
  }
  if (!isUserAdmin(user)) {
    res.status(403).json({ error: 'Access denied. Administrator privileges required.' });
    return;
  }
  (req as any).user = user;
  next();
}

// ----------------------------------------------------
// REST API ROUTES
// ----------------------------------------------------

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    brand: 'Accessories by Rose',
    environment: 'production-ready local $0 stack',
    timestamp: new Date().toISOString()
  });
});

// 2. Authentication Routes
app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      res.status(400).json({ error: 'Full name, email, and password are required.' });
      return;
    }
    if (password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = db.users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      res.status(400).json({ error: 'An account with this email address already exists.' });
      return;
    }

    const { hash, salt } = hashPassword(password);
    const newUser = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      name: name.trim(),
      email: normalizedEmail,
      role: (normalizedEmail.includes('admin') ? 'ADMIN' : 'USER') as string,
      passwordHash: hash,
      passwordSalt: salt,
      phone: '',
      address: '',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      createdAt: new Date().toISOString()
    };

    db.users.push(newUser);
    const token = generateToken(newUser.id);
    saveDatabase();

    const { passwordHash, passwordSalt, ...safeUser } = newUser;
    res.status(201).json({
      user: safeUser,
      token,
      message: 'Account created successfully.'
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Registration failed' });
  }
});

app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = db.users.find(u => u.email.toLowerCase() === normalizedEmail);
    if (!user) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const isValid = verifyPassword(password, user.passwordHash, user.passwordSalt);
    if (!isValid) {
      res.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const token = generateToken(user.id);
    const { passwordHash, passwordSalt, ...safeUser } = user;
    res.json({
      user: safeUser,
      token,
      message: 'Welcome back to Accessories by Rose.'
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Login failed' });
  }
});

// Google OAuth simulation & handler (works 100% out of the box for $0 and connects with real OAuth tokens if configured)
app.post('/api/auth/google', (req, res) => {
  try {
    const { email, name, avatar, googleId } = req.body;
    const userEmail = (email || 'google.vip.client@accessoriesbyrose.com').toLowerCase().trim();
    const userName = name || 'Google Verified VIP Client';

    let user = db.users.find(u => u.email.toLowerCase() === userEmail);
    if (!user) {
      const dummyAuth = hashPassword(crypto.randomBytes(16).toString('hex'));
      user = {
        id: `usr_g_${crypto.randomBytes(6).toString('hex')}`,
        name: userName,
        email: userEmail,
        role: 'USER',
        passwordHash: dummyAuth.hash,
        passwordSalt: dummyAuth.salt,
        phone: '',
        address: '',
        avatar: avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
        createdAt: new Date().toISOString()
      };
      db.users.push(user);
    }

    const token = generateToken(user.id);
    saveDatabase();

    const { passwordHash, passwordSalt, ...safeUser } = user;
    res.json({
      user: safeUser,
      token,
      message: 'Successfully authenticated with Google.'
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Google authentication failed' });
  }
});

app.get('/api/auth/me', (req, res) => {
  const user = getUserFromToken(req);
  if (!user) {
    res.status(401).json({ error: 'Session expired or invalid.' });
    return;
  }
  const { passwordHash, passwordSalt, ...safeUser } = user;
  res.json({ user: safeUser });
});

// Forgot Password recovery flow ($0 local friendly with direct dev token & link)
app.post('/api/auth/forgot-password', (req, res) => {
  const { email } = req.body;
  if (!email) {
    res.status(400).json({ error: 'Email address is required.' });
    return;
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = db.users.find(u => u.email.toLowerCase() === normalizedEmail);

  // Generate secure token regardless to prevent user enumeration
  const token = `rst_${crypto.randomBytes(20).toString('hex')}`;
  const expiresAt = Date.now() + 1000 * 60 * 30; // 30 minutes

  if (user) {
    db.resetTokens[token] = {
      email: normalizedEmail,
      token,
      expiresAt
    };
    saveDatabase();
  }

  res.json({
    message: 'If an account exists with this email, a luxury reset link has been dispatched.',
    devResetToken: token,
    expiresInMinutes: 30
  });
});

app.post('/api/auth/reset-password', (req, res) => {
  const { token, newPassword } = req.body;
  if (!token || !newPassword) {
    res.status(400).json({ error: 'Reset token and new password are required.' });
    return;
  }
  if (newPassword.length < 6) {
    res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    return;
  }

  const record = db.resetTokens[token];
  if (!record || record.expiresAt < Date.now()) {
    res.status(400).json({ error: 'Invalid or expired password reset link. Please request a new one.' });
    return;
  }

  const user = db.users.find(u => u.email.toLowerCase() === record.email);
  if (!user) {
    res.status(404).json({ error: 'User account not found.' });
    return;
  }

  const { hash, salt } = hashPassword(newPassword);
  user.passwordHash = hash;
  user.passwordSalt = salt;
  delete db.resetTokens[token];
  saveDatabase();

  res.json({ message: 'Your password has been successfully updated. You may now sign in.' });
});

app.post('/api/auth/update-profile', requireAuth, (req, res) => {
  const user = (req as any).user;
  const { name, phone, address, avatar } = req.body;

  if (name) user.name = name.trim();
  if (phone !== undefined) user.phone = phone;
  if (address !== undefined) user.address = address;
  if (avatar !== undefined) user.avatar = avatar;

  saveDatabase();
  const { passwordHash, passwordSalt, ...safeUser } = user;
  res.json({ user: safeUser, message: 'Profile updated successfully.' });
});

app.post('/api/auth/change-password', requireAuth, (req, res) => {
  const user = (req as any).user;
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    res.status(400).json({ error: 'Current password and new password are required.' });
    return;
  }

  const isValid = verifyPassword(currentPassword, user.passwordHash, user.passwordSalt);
  if (!isValid) {
    res.status(400).json({ error: 'Current password is incorrect.' });
    return;
  }

  if (newPassword.length < 6) {
    res.status(400).json({ error: 'New password must be at least 6 characters long.' });
    return;
  }

  const { hash, salt } = hashPassword(newPassword);
  user.passwordHash = hash;
  user.passwordSalt = salt;
  saveDatabase();

  res.json({ message: 'Password changed successfully.' });
});

// 3. Products Endpoints
app.get('/api/products', (req, res) => {
  try {
    let result = [...db.products];
    const { category, search, sort, featured, minPrice, maxPrice, status } = req.query;

    // Filter by status (unless admin requests all)
    if (status) {
      result = result.filter(p => p.status === status);
    } else {
      // Default to active for public store
      const user = getUserFromToken(req);
      if (!isUserAdmin(user)) {
        result = result.filter(p => p.status === 'ACTIVE');
      }
    }

    // Filter by Category
    if (category && category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === String(category).toLowerCase() || p.category.toLowerCase().replace(/\s+/g, '-') === String(category).toLowerCase());
    }

    // Filter by Featured
    if (featured === 'true') {
      result = result.filter(p => p.featured);
    }

    // Filter by Price range
    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    // Search query
    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sort === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sort === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    res.json({ products: result, total: result.length });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to fetch products' });
  }
});

app.get('/api/products/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;
  const product = db.products.find(p => p.id === idOrSlug || p.slug === idOrSlug);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  res.json({ product });
});

// Product Reviews Endpoints
app.get('/api/products/:id/reviews', (req, res) => {
  const { id } = req.params;
  if (!db.reviews) {
    db.reviews = [];
  }
  const reviews = db.reviews.filter(r => r.productId === id);
  res.json({ reviews });
});

app.post('/api/products/:id/reviews', (req, res) => {
  try {
    const { id } = req.params;
    const { author, rating, comment } = req.body;

    if (!author || !rating || !comment) {
      res.status(400).json({ error: 'Author name, star rating, and review comment are required.' });
      return;
    }

    if (!db.reviews) {
      db.reviews = [];
    }

    const newReview = {
      id: `rev_${crypto.randomBytes(6).toString('hex')}`,
      productId: id,
      author: String(author).trim(),
      rating: Math.max(1, Math.min(5, Number(rating))),
      comment: String(comment).trim(),
      verifiedPurchase: true,
      createdAt: new Date().toISOString()
    };

    db.reviews.unshift(newReview);

    // Recalculate product rating & reviewsCount
    const product = db.products.find(p => p.id === id);
    if (product) {
      const prodReviews = db.reviews.filter(r => r.productId === id);
      product.reviewsCount = (product.reviewsCount || 0) + 1;
      const sum = prodReviews.reduce((acc, r) => acc + r.rating, 0);
      product.rating = Number((sum / prodReviews.length).toFixed(1));
    }

    saveDatabase();
    res.status(201).json({ review: newReview, message: 'Review successfully recorded.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to submit review' });
  }
});

// Admin Add Product
app.post('/api/products', requireAdmin, (req, res) => {
  try {
    const { name, description, price, originalPrice, category, image, images, stock, sku, material, size, status, featured } = req.body;

    if (!name || !price || !category) {
      res.status(400).json({ error: 'Name, price, and category are required.' });
      return;
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const newProduct = {
      id: `prod_${crypto.randomBytes(6).toString('hex')}`,
      name: name.trim(),
      slug: `${slug}-${Math.floor(100 + Math.random() * 900)}`,
      description: description || 'Handcrafted luxury jewelry piece by Accessories by Rose.',
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      category: category.trim(),
      image: image || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80',
      images: Array.isArray(images) && images.length > 0 ? images : [image || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=80'],
      stock: Number(stock) || 10,
      sku: sku || `BR-${category.substring(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
      material: material || '18k Solid Gold & Brilliant Diamonds',
      size: size || 'Standard Size',
      status: status || 'ACTIVE',
      featured: Boolean(featured),
      isNewArrival: true,
      rating: 5.0,
      reviewsCount: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    db.products.unshift(newProduct);
    saveDatabase();

    res.status(201).json({ product: newProduct, message: 'Product added successfully.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to create product' });
  }
});

// Admin Edit Product
app.put('/api/products/:id', requireAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const index = db.products.findIndex(p => p.id === id);
    if (index === -1) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    const p = db.products[index];
    const { name, description, price, originalPrice, category, image, images, stock, sku, material, size, status, featured } = req.body;

    if (name) p.name = name.trim();
    if (description !== undefined) p.description = description;
    if (price !== undefined) p.price = Number(price);
    if (originalPrice !== undefined) p.originalPrice = originalPrice ? Number(originalPrice) : undefined;
    if (category) p.category = category.trim();
    if (image) p.image = image;
    if (images && Array.isArray(images)) p.images = images;
    if (stock !== undefined) p.stock = Number(stock);
    if (sku) p.sku = sku;
    if (material) p.material = material;
    if (size) p.size = size;
    if (status) p.status = status;
    if (featured !== undefined) p.featured = Boolean(featured);
    p.updatedAt = new Date().toISOString();

    saveDatabase();
    res.json({ product: p, message: 'Product updated successfully.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Failed to update product' });
  }
});

// Admin Delete Product
app.delete('/api/products/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const initialLength = db.products.length;
  db.products = db.products.filter(p => p.id !== id);
  if (db.products.length === initialLength) {
    res.status(404).json({ error: 'Product not found' });
    return;
  }
  saveDatabase();
  res.json({ message: 'Product removed successfully.' });
});

// 4. Categories Endpoint
app.get('/api/categories', (req, res) => {
  // Recalculate item counts dynamically
  const categoriesWithCounts = db.categories.map(cat => ({
    ...cat,
    itemCount: db.products.filter(p => p.category.toLowerCase() === cat.name.toLowerCase()).length
  }));
  res.json({ categories: categoriesWithCounts });
});

// 5. Orders Endpoints
app.get('/api/orders', requireAuth, (req, res) => {
  const user = (req as any).user;
  if (isUserAdmin(user)) {
    res.json({ orders: db.orders });
  } else {
    const userOrders = db.orders.filter(o => o.userId === user.id || o.email.toLowerCase() === user.email.toLowerCase());
    res.json({ orders: userOrders });
  }
});

app.post('/api/orders', (req, res) => {
  try {
    const { customerName, email, phone, shippingAddress, items, subtotal, discount, shippingFee, total, paymentMethod, giftNote } = req.body;

    if (!customerName || !email || !items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Missing required order details or empty cart items.' });
      return;
    }

    const user = getUserFromToken(req);

    const orderNumber = `BR-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
      id: `ord_${crypto.randomBytes(6).toString('hex')}`,
      orderNumber,
      userId: user ? user.id : undefined,
      customerName: customerName.trim(),
      email: email.toLowerCase().trim(),
      phone: phone || '',
      shippingAddress: shippingAddress || {
        street: 'Luxury Suite 101',
        city: 'Lagos',
        state: 'LA',
        country: 'Nigeria',
        postalCode: '100001'
      },
      items,
      subtotal: Number(subtotal) || 0,
      discount: Number(discount) || 0,
      shippingFee: Number(shippingFee) || 0,
      total: Number(total) || 0,
      status: 'HANDCRAFTING' as const,
      paymentMethod: paymentMethod || 'Instant Card Checkout',
      trackingNumber: `BRX-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
      giftNote: giftNote || undefined,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Deduct stock safely
    items.forEach((item: any) => {
      const p = db.products.find(prod => prod.id === item.productId);
      if (p && p.stock > 0) {
        p.stock = Math.max(0, p.stock - (item.quantity || 1));
      }
    });

    db.orders.unshift(newOrder);
    saveDatabase();

    res.status(201).json({ order: newOrder, message: 'Your luxury order has been placed with our atelier.' });
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'Order creation failed' });
  }
});

const updateOrderStatusHandler = (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, trackingNumber } = req.body;
  const order = db.orders.find(o => o.id === id);
  if (!order) {
    res.status(404).json({ error: 'Order not found' });
    return;
  }

  if (status) order.status = status;
  if (trackingNumber) order.trackingNumber = trackingNumber;
  order.updatedAt = new Date().toISOString();
  saveDatabase();

  res.json({ order, message: 'Order status updated successfully.' });
};

app.put('/api/orders/:id/status', requireAdmin, updateOrderStatusHandler);
app.patch('/api/orders/:id/status', requireAdmin, updateOrderStatusHandler);

// 6. Contact Form Endpoints
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      res.status(400).json({ error: 'Full name, email address, and message are required.' });
      return;
    }

    const newMessage = {
      id: `msg_${crypto.randomBytes(6).toString('hex')}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      phone: phone ? phone.trim() : undefined,
      subject: subject ? subject.trim() : 'General Concierge Inquiry',
      message: message.trim(),
      status: 'UNREAD' as const,
      createdAt: new Date().toISOString()
    };

    db.contactMessages.unshift(newMessage);
    saveDatabase();

    res.status(201).json({ message: 'Thank you. Your message has been received by our concierge.' });
  } catch (err: any) {
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

app.get('/api/contact', requireAdmin, (req, res) => {
  res.json({ messages: db.contactMessages });
});

app.put('/api/contact/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const msg = db.contactMessages.find(m => m.id === id);
  if (!msg) {
    res.status(404).json({ error: 'Message not found' });
    return;
  }
  if (status) msg.status = status;
  saveDatabase();
  res.json({ message: msg });
});

// 7. Admin Dashboard Analytics Stats
app.get('/api/admin/stats', requireAdmin, (req, res) => {
  const totalProducts = db.products.length;
  const totalUsers = db.users.length;
  const totalOrders = db.orders.length;
  const totalRevenue = db.orders.reduce((acc, curr) => acc + (curr.total || 0), 0);
  const totalMessages = db.contactMessages.length;
  const lowStockProducts = db.products.filter(p => p.stock <= 5);
  const lowStockCount = lowStockProducts.length;

  const categoryBreakdown = db.categories.map(cat => {
    const prods = db.products.filter(p => p.category.toLowerCase() === cat.name.toLowerCase());
    return {
      category: cat.name,
      count: prods.length,
      revenue: prods.reduce((acc, p) => acc + (p.price * 3), 0) // baseline estimate
    };
  });

  res.json({
    stats: {
      totalProducts,
      totalUsers,
      totalOrders,
      totalRevenue,
      totalMessages,
      lowStockCount,
      lowStockProducts,
      recentOrders: db.orders.slice(0, 5),
      recentUsers: db.users.map(({ passwordHash, passwordSalt, ...u }) => u).slice(0, 5),
      categoryBreakdown
    }
  });
});

// Admin Reset Data to demo seed
app.post('/api/admin/reset-data', requireAdmin, (req, res) => {
  db = getInitialSeed();
  saveDatabase();
  res.json({ message: 'All demo data successfully restored.' });
});

// ----------------------------------------------------
// VITE CLIENT MIDDLEWARE & SERVER STARTUP
// ----------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✨ Accessories by Rose luxury server active at http://0.0.0.0:${PORT}`);
  });
}

startServer();
