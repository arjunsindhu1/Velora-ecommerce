import { Product, Review } from '../types';

export const PRODUCTS: Product[] = [
  // MEN PRODUCTS
  {
    id: 'vl-m001',
    name: 'VELORA Essential Black Tee',
    code: 'VL-M001',
    price: 1899,
    salePrice: 1499,
    description: 'Artisanal tailoring meets everyday ease. Crafted from 240GSM extra-long staple organic cotton, the Essential Black Tee features a dense, structured drape, a slightly relaxed silhouette, and a reinforced ribbed collar that holds its shape through clean styling and repeat wear.',
    images: [
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Noir', hex: '#000000' },
      { name: 'Pure White', hex: '#FFFFFF' },
      { name: 'Warm Charcoal', hex: '#2C2C2C' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['new-arrivals', 'best-sellers', 'essentials'],
    details: [
      '100% Organic Egyptian Cotton',
      'Heavyweight 240GSM tight-weave construction',
      'Preshrunk for a lifetime of perfect fits',
      'Crafted with premium flatlock comfort seams',
      'Made in Portugal'
    ]
  },
  {
    id: 'vl-m002',
    name: 'Urban Oversized T-Shirt',
    code: 'VL-M002',
    price: 2499,
    salePrice: null,
    description: 'An architectural take on casual streetwear. Featuring an exaggerated drop-shoulder form, wider sleeves, and a heavy drape that contours with a premium stance. Inspired by modern high-end minimalist design houses in Tokyo.',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1562157873-818bc0726f68?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk Sand', hex: '#E5DCD3' },
      { name: 'Slate Gray', hex: '#6D7175' },
      { name: 'Aesthetic Black', hex: '#111111' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['streetwear', 'new-arrivals'],
    details: [
      '100% Cotton French Terry loop knit',
      'Thick ribbed collar with double stitching',
      'Generously dropped shoulders for a relaxed visual line',
      'Breathable, premium airflow yarn',
      'Machine wash inside out'
    ]
  },
  {
    id: 'vl-m003',
    name: 'Premium Cotton Polo',
    code: 'VL-M003',
    price: 2999,
    salePrice: 2499,
    description: 'Refined classic polo styled for the contemporary workspace and leisure. Made using ultra-fine mercerized piqué knit cotton which yields a subtle luster, higher resilience, and silky-soft thermal hand feel. Clean hidden-button placket for a futuristic design outline.',
    images: [
      'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Monolith Gray', hex: '#A3A3A3' },
      { name: 'Midnight Navy', hex: '#1B2A4A' },
      { name: 'Onyx', hex: '#000000' }
    ],
    stockStatus: 'Low Stock',
    category: 'Men',
    tags: ['essentials', 'formal'],
    details: [
      '100% Double-mercerized long-staple cotton',
      'Seamless flat-knit luxury collar',
      'Hidden French placket engineering',
      'Tonal luxury logo micro-embroidery',
      'Tailored side slit details'
    ]
  },
  {
    id: 'vl-m004',
    name: 'Luxury Hoodie',
    code: 'VL-M004',
    price: 4999,
    salePrice: 4299,
    description: 'The definitive luxury lounge layer. Sculpted from heavyweight premium loopback cotton fleeced lining with a double-layered structured hood. Absolutely no drawstrings for a perfectly clean, high-concept visual profile.',
    images: [
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Alabaster', hex: '#F0ECE1' },
      { name: 'Charcoal Noir', hex: '#1D1D1D' },
      { name: 'Sartorial Beige', hex: '#D7C3AD' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['best-sellers', 'streetwear', 'essentials'],
    details: [
      'Premium 450GSM organic brushed cotton fleece',
      'Self-lined structured hood with crossover neck detailing',
      'Kangaroo handwarmer pocket with blind safety seams',
      'Ribbed side expansion gussets for structural agility',
      'Made in Italy'
    ]
  },
  {
    id: 'vl-m005',
    name: 'Street Cargo Pants',
    code: 'VL-M005',
    price: 3899,
    salePrice: null,
    description: 'A masterpiece in utility tailoring. Engineered with premium military-grade cotton ripstop weave, sleek flush-fitting cargo pockets, and adjustable architectural cuff cinches that allow transition from structured taper to relaxed straight trouser aesthetic.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Obsidian Black', hex: '#0B0B0C' },
      { name: 'Tactical Olive', hex: '#4B5320' },
      { name: 'Gravel Grey', hex: '#52525B' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['streetwear', 'new-arrivals'],
    details: [
      'Cotton-Nylon technical ripstop blend',
      'Dual flat-lying secure side utility compartments',
      'Premium YKK metal hardware and zipper closures',
      'Articulated knee design for ease of movement',
      'Adjustable toggle cinch pulls at cuffs'
    ]
  },
  {
    id: 'vl-m006',
    name: 'Signature Denim Jacket',
    code: 'VL-M006',
    price: 5499,
    salePrice: 4799,
    description: 'The denim jacket, elevated. Handcrafted from premium 14oz Japanese selvedge denim, this individual garment undergoes a gentle eco-wash treatment for unmatched textural richness. Clean, minimalist linear panels with hidden handwarmer compartments.',
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Raw Indigo', hex: '#1C3144' },
      { name: 'Midnight Black', hex: '#131313' }
    ],
    stockStatus: 'Low Stock',
    category: 'Men',
    tags: ['best-sellers', 'streetwear'],
    details: [
      '14oz Authentic Japanese Selvedge Cotton Denim',
      'Matte gunmetal custom branded rivets and buttons',
      'Clean interior pockets for technical devices',
      'Tailored waistband adjustments',
      'Durable chainstitch flat welt construction'
    ]
  },
  {
    id: 'vl-m007',
    name: 'Minimalist Sweatshirt',
    code: 'VL-M007',
    price: 3299,
    salePrice: 2899,
    description: 'Clean geometry for thermal comfort. Crafted from rich heavy loop cotton French terry fabric. Featuring a modern, clean micro-mock collar and a structural cut line along the arm panels that removes underarm bulk.',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#FAF9F6' },
      { name: 'Sage Green', hex: '#8F9779' },
      { name: 'Concrete Grey', hex: '#8A8A8A' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['essentials', 'summer'],
    details: [
      '95% Organic Cotton, 5% Lycra stretch fibers',
      'Ultra-fine double rib mock neckline',
      'Seamless minimal cuff transitions',
      'Breathable technical interior skin weave',
      'Made in Sweden'
    ]
  },
  {
    id: 'vl-m008',
    name: 'Performance Joggers',
    code: 'VL-M008',
    price: 2999,
    salePrice: null,
    description: 'The pinnacle of luxury movement apparel. Merging sleek tailoring contours with athletic performance stretch. Fabricated from smooth, high-density technical fibers that repel water, wick humidity, and move in complete harmony with you.',
    images: [
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Carbon Black', hex: '#161617' },
      { name: 'Mist', hex: '#D2D2D4' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['essentials', 'streetwear'],
    details: [
      'Technical multi-direction stretch double knit fabric',
      'Concealed security seam zipper pockets',
      'Ergonomic panel geometry to minimize friction',
      'Structured adjustable interior belt-drawstring',
      'High-recovery fabric memory preserves silhouette shape'
    ]
  },
  {
    id: 'vl-m009',
    name: 'Elite Formal Shirt',
    code: 'VL-M009',
    price: 3999,
    salePrice: 3499,
    description: 'Expertly engineered for high-altitude confidence. Made using premium Egyptian Giza linen-cotton formulation that offers outstanding air cooling and resistance to creasing. Features an elegant semi-spread Italian soft collar.',
    images: [
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1554568218-0f1715e72254?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Opulent White', hex: '#FFFFFF' },
      { name: 'Bespoke Blue', hex: '#E0ECF8' },
      { name: 'Onyx Black', hex: '#050505' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['formal', 'best-sellers'],
    details: [
      'Premium Egyptian Giza linen & long staple cotton custom composite',
      'Mother of Pearl custom buttons',
      'Removable rigid brass collar stays included',
      'Exquisite 22 stitches per inch finish detailing',
      'Tailored athletic taper silhouette'
    ]
  },
  {
    id: 'vl-m010',
    name: 'Modern Fit Trousers',
    code: 'VL-M010',
    price: 4499,
    salePrice: null,
    description: 'Luxurious structure designed for day-wide poise. Clean flat-fronted aesthetic containing dynamic internal waistband flexibility, ideal for clean transitions from executive meetings to premium dining tables.',
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517423568366-8b83523034fd?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian Black', hex: '#0B0B0C' },
      { name: 'Antelope Taupe', hex: '#C2B29F' },
      { name: 'Slate Gray', hex: '#4A4C4F' }
    ],
    stockStatus: 'In Stock',
    category: 'Men',
    tags: ['formal', 'essentials'],
    details: [
      'Super-fine lightweight Italian wool composite',
      'Smart interior flex waistband lining',
      'Reinforced crotch guard stitching',
      'Secured dual-tier back pockets with hidden buttons',
      'Shipped with unhemmed trouser bottoms for custom precision tailoring'
    ]
  },

  // WOMEN PRODUCTS
  {
    id: 'vl-w001',
    name: 'Luxe Crop Top',
    code: 'VL-W001',
    price: 1699,
    salePrice: 1299,
    description: 'An architectural crop crafted in heavy, double-knit modal blend textile. Provides magnificent stretch recovery and rich visual texture. Features an elegant high-neck posture and a structured supportive hemline.',
    images: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Midnight Onyx', hex: '#000000' },
      { name: 'Sartorial Cream', hex: '#FDFBF7' },
      { name: 'Velvet Cognac', hex: '#9E5B3D' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['new-arrivals', 'essentials', 'summer'],
    details: [
      '84% Modal, 12% Nylon, 4% Elasthan luxury fabric wrap',
      'Breathable, ultra-soft silktouch hand feel',
      'Seamless raw edge hem structure',
      'Dual flatlock secure stitching comfort',
      'Designed in Paris, France'
    ]
  },
  {
    id: 'vl-w002',
    name: 'Oversized Fashion Tee',
    code: 'VL-W002',
    price: 2199,
    salePrice: null,
    description: 'Generous, luxury-weight mock neck garment designed with absolute volumetric elegance. Re-engineered tailored sleeves drape in a perfectly structured taper rather than flaring outwards, establishing high luxury authority.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Pure Chalk', hex: '#FFFFFF' },
      { name: 'Earth Clay', hex: '#D2B48C' },
      { name: 'Onyx', hex: '#111111' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['essentials', 'summer'],
    details: [
      '100% Supreme Organic Mercerized Pima Cotton',
      'Thick flat mock-neck collar frame (2.5cm width)',
      'Subtle double-knit split side seam details',
      'Breathable structure designed to endure warm summers with style',
      'Pre-washed with premium fabric softener for immediate luxury handfeel'
    ]
  },
  {
    id: 'vl-w003',
    name: 'Premium Hoodie',
    code: 'VL-W003',
    price: 4799,
    salePrice: 3999,
    description: 'Constructed to showcase architectural volume. This premium hoodie is built with extra-thick cotton French Terry structure. Deep dropped-shoulder line, seamless invisible side-entry slit pockets, and high-cut ribs create an avant-garde silhouette.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Taupe Mist', hex: '#E3DFDA' },
      { name: 'Midnight Charcoal', hex: '#262626' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['best-sellers', 'streetwear'],
    details: [
      '100% Organic Cotton heavyweight 420GSM loops',
      'Minimal clean cuffs and hidden hem adjustments',
      'Fully structured multi-panel luxury hood',
      'Anti-pilling technical surface treatment',
      'Handcrafted finish details'
    ]
  },
  {
    id: 'vl-w004',
    name: 'Modern Co-ord Set',
    code: 'VL-W004',
    price: 7999,
    salePrice: 6999,
    description: 'Effortless luxury in motion. An exquisite two-piece coordinating ensemble featuring a relaxed structured wide-sleeve tunic wrap and matching architectural wide-leg drape pants. Seamlessly floats on the body for a calm, commanding posture.',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sartorial Alabaster', hex: '#ECE3D5' },
      { name: 'Deep Sage', hex: '#586A5E' },
      { name: 'Absolute Dark', hex: '#151515' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['new-arrivals', 'best-sellers', 'formal'],
    details: [
      'Viscose-Linen luxury breathable composite weave',
      'Subtle silk lining in trousers for majestic tactile flow',
      'Tunic features a clean concealed front placket',
      'Elasticized flat rear waistband system for flawless custom hip fit',
      'Luxury dry clean recommended'
    ]
  },
  {
    id: 'vl-w005',
    name: 'Elegant Overshirt',
    code: 'VL-W005',
    price: 3499,
    salePrice: 2999,
    description: 'An elegant, versatile layering companion. Crafted with a premium micro-suede feeling double-stitch finish. Features clean dropped shoulders, a premium curved hem, and exquisite horn button accents.',
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Desert Camel', hex: '#C0A080' },
      { name: 'Ivory Cream', hex: '#FAF5EF' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['essentials', 'summer'],
    details: [
      'Vapor-brushed premium heavy cotton-twill blend',
      'Real polished horn detail buttons',
      'Elegant oversized side security pockets',
      'Premium double-needle reinforced structural seams',
      'Wrinkle-resistant luxury finish'
    ]
  },
  {
    id: 'vl-w006',
    name: 'Relaxed Fit Denim',
    code: 'VL-W006',
    price: 4999,
    salePrice: null,
    description: 'The standard of luxury denim. High-rise tailored waist with a fluid, relaxed leg design that pools perfectly over boots and fine loafers. Handcrafted in heavy-weight raw-edge authentic Japanese indigo composite, dyed through organic plant processes.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['26', '28', '30', '32'],
    colors: [
      { name: 'Aesthetic Indigo', hex: '#3B5998' },
      { name: 'Washed Ash', hex: '#777777' }
    ],
    stockStatus: 'Low Stock',
    category: 'Women',
    tags: ['best-sellers', 'streetwear'],
    details: [
      '13.5oz Ring-spun pure cotton Japanese denim',
      'Custom silver-finished brass structural revetments',
      'Ultra-high waisted structural tailoring silhouette',
      'Aesthetic raw-cut tailored hems for customize adjusting',
      'Designed to age beautifully over decades of wear'
    ]
  },
  {
    id: 'vl-w007',
    name: 'Urban Jacket',
    code: 'VL-W007',
    price: 5999,
    salePrice: 4999,
    description: 'An avant-garde outerwear statement. Clean linear geometries, a minimal stand collar, and a technical water-repellent shell paired with high-end thermo-regulating satin interior feel. Designed to defy elements with elegant confidence.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Ink Black', hex: '#1C1C1E' },
      { name: 'Oyster White', hex: '#EAE6E1' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['streetwear', 'new-arrivals'],
    details: [
      'Technical nylon canvas with matte Teflon coating',
      'Heavy-duty internal YKK dual-way zipper track',
      'Windproof high-collar collar contour design with secure buttoning',
      'Silky inner-lining composite feel',
      'Aesthetic storage compartments on interior panels'
    ]
  },
  {
    id: 'vl-w008',
    name: 'Casual Lounge Set',
    code: 'VL-W008',
    price: 6499,
    salePrice: 5499,
    description: 'Pure tactile therapy. Constructed using cloud-soft organic bamboo-cotton loop knit, featuring an architectural balloon-sleeve crewknit sweater and tailored matching relaxed sweatpants with luxury metal-tipped drawstrings.',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Melted Cream', hex: '#FDFBF7' },
      { name: 'Sartorial Grey', hex: '#9CA3AF' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['essentials', 'best-sellers'],
    details: [
      '70% Eco-Bamboo fiber, 30% Organic Cotton premium weave',
      'Heavy stretch ribbed trim outlines',
      'Ultra-breathable micro loop inner weave',
      'Perfect recovery stretch parameters',
      'Preshrunk with eco-enzymatic cycle washings'
    ]
  },
  {
    id: 'vl-w009',
    name: 'Essential Tank Top',
    code: 'VL-W009',
    price: 1499,
    salePrice: 1199,
    description: 'The foundation of elevated styling. Built in heavy-ribbed breathable organic cotton with high elasticity. Featuring a highly sculpted racerback neckline and form-fit waist curvature designed to layer perfectly under premium structured blazers.',
    images: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Chalk White', hex: '#FFFFFF' },
      { name: 'Core Onyx', hex: '#0C0C0C' },
      { name: 'Beige Drift', hex: '#E7DEC9' }
    ],
    stockStatus: 'In Stock',
    category: 'Women',
    tags: ['essentials', 'summer'],
    details: [
      'Premium ribbed 280GSM Egyptian Cotton combed cotton with Lycra',
      'Sculpted high-cut visual shoulders',
      'Deep binding hems for incredible structural lifecycle stability',
      'Non-sheer ultra-opacity density knit layer',
      'Made in Italy'
    ]
  },
  {
    id: 'vl-w010',
    name: 'Signature Dress',
    code: 'VL-W010',
    price: 8999,
    salePrice: 7999,
    description: 'A masterpiece in dramatic geometry. This fluid, signature maxi dress wraps the body with high-contrast, structured pleats and flowing drapes. Tailored to absolute perfection, it creates a sleek, high-fashion impact at any elite evening gathering.',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Obsidian Noir', hex: '#0B0B0C' },
      { name: 'Luxury Gold Hue', hex: '#C9A96E' }
    ],
    stockStatus: 'Low Stock',
    category: 'Women',
    tags: ['best-sellers', 'new-arrivals', 'formal'],
    details: [
      'Pure heavy organic fluid silk satin jersey blend',
      'Seamless concealed back zipper enclosure',
      'Exquisite hand-folded pleats',
      'Double structural inner layer keeps a flawless form integrity',
      'Made in France'
    ]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Nikhil R.',
    rating: 5,
    title: 'The fabric weight is incredible',
    comment: 'Absolutely blown away by the quality of the VELORA Essential Black Tee. It has a real heavy weight to it, drapes extremely well, and unlike other brands, the collar has not lost shape or loosened even after multiple washes. Truly premium craftsmanship!',
    date: 'June 10, 2026',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'Ananya S.',
    rating: 5,
    title: 'Sartorial Masterpiece',
    comment: 'The Modern Co-ord Set in Sartorial Alabaster feels like something you buy at high-end Paris boutiques for quadruple the price. It possesses that rare organic linen flow combined with perfect tailored weight so it doesnt look baggy. Phenomenal job, VELORA.',
    date: 'June 14, 2026',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'Kabir D.',
    rating: 5,
    title: 'Minimalist Dream',
    comment: 'No loud branding, outstanding material, and the architectural drop shoulder on the Luxury Hoodie makes it look structured and formal despite being loungewear. Highly recommended.',
    date: 'May 28, 2026',
    verified: true
  },
  {
    id: 'rev-4',
    name: 'Meera K.',
    rating: 5,
    title: 'Elite quality, perfect fit',
    comment: 'Unbelievably rich texture on the Signature Dress. It forms a sleek, commanding posture. Ordering through WhatsApp was surprisingly fast and clean. The customer representative knew exactly which size would suit my measurements.',
    date: 'June 18, 2026',
    verified: true
  }
];

export const FAQS = [
  {
    question: 'How do I place an order via WhatsApp?',
    answer: 'It is simple and secure. Simply browse our collections, select your preferred size and color on the product page, and click the "Buy Now via WhatsApp" CTA. This automatically generates a curated template message containing the product name, official code, and pricing, and connects you directly to our global team on +91 8199819994. We will confirm your delivery address and share premium payment options instantly.'
  },
  {
    question: 'What are your delivery timelines?',
    answer: 'We dispatch all bespoke and ready-to-wear items within 24 hours of confirmation. Standard delivery takes 2-4 business days across metro cities in India, while regional delivery is completed in 3-5 business days. Your package is fully insured and delivered in our signature luxury black-and-white dustbox.'
  },
  {
    question: 'Can I return or exchange a product if it does not fit?',
    answer: 'Yes, we value your confidence above all. We offer a complimentary, no-questions-asked 14-day exchange or refund window. Simply message our WhatsApp concierge desk, and we will schedule a secure premium courier pickup right at your doorstep.'
  },
  {
    question: 'How can I ensure correct sizing?',
    answer: 'Every category follows a premium modern European fit profile. We display precise measurements on our dynamic sizing chart widget. If you are unsure, simply text our WhatsApp helpline with your height and weight, and our master tailors will recommend your perfect fit.'
  },
  {
    question: 'Where are VELORA apparel garments manufactured?',
    answer: 'We operate in association with high-tier artisanal mills across Portugal, Italy, Sweden, and Japan to secure premium organic cotton yarn, selvedge denim, and double-knit modal wraps under safe, ethically sustainable environments.'
  }
];
