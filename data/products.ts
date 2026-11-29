export type TShirtSize = 'M' | 'L' | 'XL' | '2XL' | '3XL';

export interface StorySection {
  id: string;
  headline: string;
  subline: string;
  range: [number, number];
}

export interface StoreLocation {
  id: string;
  city: string;
  storeName: string;
  shopNumber?: string;
  address: string;
  mapsUrl: string;
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  gsm: string;
  material: string;
  price: string;
  folderPath: string;
  frameCount: number;
  frameExtension: 'jpg' | 'webp';
  heroImage: string;
  themeColor: string;
  gradient: string;
  features: {
    title: string;
    description: string;
  }[];
  sizes: TShirtSize[];
  colours: string;
  assortedColours: string;
  bundleQuantity: string;
  storySections: StorySection[];
  detailsSection: {
    headline: string;
    specs: {
      label: string;
      value: string;
    }[];
  };
  wholesaleSection: {
    headline: string;
    subheading: string;
    description: string;
    rules: string[];
  };
  contactDetails: {
    phone: string;
    phoneUrl: string;
    whatsappUrl: string;
    defaultWhatsappMessage: string;
    locations: StoreLocation[];
  };
}

export const tharaProduct: Product = {
  id: 'thara-premium-cotton',
  name: 'THARA TEX',
  tagline: 'Comfort. Crafted. Confidence.',
  description:
    'Made for everyday comfort. Supplied for wholesale excellence. Crafted from 200 GSM 100% pure cotton with signature minimal left-chest embroidery.',
  gsm: '200 GSM',
  material: '100% Pure Cotton',
  price: 'Contact for wholesale pricing',
  folderPath: '/images/thara',
  frameCount: 118,
  frameExtension: 'jpg',
  heroImage: '/images/thara/1.jpg',
  themeColor: '#A94319',
  gradient: 'linear-gradient(135deg, #57200F 0%, #A94319 55%, #C69B62 100%)',
  features: [
    {
      title: '200 GSM Fabric',
      description:
        'Substantial mid-heavyweight knit engineered for structured drape and lasting everyday wear.',
    },
    {
      title: '100% Pure Cotton',
      description:
        'Carefully selected pure cotton yarns offering natural breathability and a soft hand-feel.',
    },
    {
      title: 'Comfortable Everyday Wear',
      description:
        'Balanced crew-neck proportions, clean sleeve length, and smooth seams built for daily comfort.',
    },
    {
      title: 'Premium Finish',
      description:
        'Refined stitching and crisp left-chest THARA TEX embroidery tailored for retail-ready presentation.',
    },
  ],
  sizes: ['M', 'L', 'XL', '2XL', '3XL'],
  colours: '5 Assorted Colours',
  assortedColours: '5 Colours',
  bundleQuantity: '30 Pieces',
  storySections: [
    {
      id: 'story-1',
      headline: 'COMFORT IS THE NEW LUXURY.',
      subline: 'Sculpted in dark burnt-orange pure cotton.',
      range: [0.04, 0.26],
    },
    {
      id: 'story-2',
      headline: '100% PURE COTTON.',
      subline: 'Breathable natural fibres with refined texture.',
      range: [0.28, 0.50],
    },
    {
      id: 'story-3',
      headline: '200 GSM. PREMIUM FEEL.',
      subline: 'Substantial weight. Effortless silhouette.',
      range: [0.52, 0.74],
    },
    {
      id: 'story-4',
      headline: 'CRAFTED FOR EVERYDAY.',
      subline: 'Wholesale excellence in 30-piece bundles.',
      range: [0.76, 0.96],
    },
  ],
  detailsSection: {
    headline: 'BUILT FOR EVERYDAY COMFORT.',
    specs: [
      { label: 'Fabric', value: '100% Pure Cotton' },
      { label: 'Fabric Weight', value: '200 GSM' },
      { label: 'Product', value: 'Premium Cotton T-Shirt' },
      { label: 'Sizes', value: 'M, L, XL, 2XL, 3XL' },
      { label: 'Bundle Sizing', value: 'Single Size Per Bundle (No Mixed Sizes)' },
      { label: 'Supply Type', value: 'Wholesale Only' },
      { label: 'Bundle Quantity', value: '30 Pieces' },
      { label: 'Colour Selection', value: '5 Assorted Colours' },
    ],
  },
  wholesaleSection: {
    headline: 'WHOLESALE MADE SIMPLE.',
    subheading: 'ONE BUNDLE. 30 PIECES. ONE SIZE. FIVE COLOURS.',
    description:
      'THARA TEX supplies T-shirts exclusively in full wholesale bundles. Each 30-piece bundle is packed in a single size across five assorted colours—sizes are not mixed within a bundle.',
    rules: [
      'Minimum order: 1 full bundle',
      'Each bundle: 30 pieces',
      'One single size per bundle (sizes are not mixed in a bundle)',
      'Five assorted colours per bundle',
      'Individual T-shirt sales are not available',
      'Orders below 30 pieces are not accepted',
      'Wholesale pricing is shared through direct enquiry',
    ],
  },
  contactDetails: {
    phone: '9442003819',
    phoneUrl: 'tel:+919442003819',
    whatsappUrl: 'https://wa.me/919442003819',
    defaultWhatsappMessage:
      'Hello THARA TEX, I am interested in your wholesale 100% pure cotton T-shirts. Please share the latest catalogue, available colours, sizes, and wholesale pricing.',
    locations: [
      {
        id: 'tiruppur',
        city: 'Tiruppur',
        storeName: 'THARA TEX — Tiruppur Store',
        address:
          '72/32, Nesavalar Colony 2nd St, near mariyamman temple, Thirumalai Nagar, Nesavalar Colony, Tiruppur, Tamil Nadu 641602',
        mapsUrl:
          'https://www.google.com/maps/dir/?api=1&destination=72%2F32%2C+Nesavalar+Colony+2nd+St%2C+near+mariyamman+temple%2C+Thirumalai+Nagar%2C+Nesavalar+Colony%2C+Tiruppur%2C+Tamil+Nadu+641602',
      },
      {
        id: 'erode',
        city: 'Erode',
        storeName: 'CK Baniyan Market',
        shopNumber: 'A108',
        address:
          'CK Baniyan Market, 194/50D, Bhavani Main Rd, Ashokapuram, Erode, Tamil Nadu 638004',
        mapsUrl:
          'https://www.google.com/maps/dir/?api=1&destination=CK+Baniyan+Market%2C+194%2F50D%2C+Bhavani+Main+Rd%2C+Ashokapuram%2C+Erode%2C+Tamil+Nadu+638004',
      },
    ],
  },
};

export function buildWhatsappEnquiryUrl(selectedSizes: TShirtSize[] = []): string {
  const baseUrl = tharaProduct.contactDetails.whatsappUrl;

  if (selectedSizes.length === 0) {
    const encoded = encodeURIComponent(tharaProduct.contactDetails.defaultWhatsappMessage);
    return `${baseUrl}?text=${encoded}`;
  }

  const message = [
    'Hello THARA TEX, I am interested in your wholesale T-shirts.',
    '',
    'Product: 200 GSM 100% Pure Cotton',
    'Bundle Quantity: 30 Pieces (Single Size Per Bundle)',
    'Colours: 5 Assorted Colours',
    `Preferred Bundle Size(s): ${selectedSizes.join(', ')}`,
    '',
    'Please share the latest catalogue, available colour combinations, size availability, wholesale price, and delivery details.',
  ].join('\n');

  return `${baseUrl}?text=${encodeURIComponent(message)}`;
}
