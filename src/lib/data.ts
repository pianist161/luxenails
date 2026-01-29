export interface Service {
  id: string
  name: string
  description: string
  price: number
  duration: number // in minutes
  category: 'manicure' | 'pedicure' | 'nail-art' | 'extensions'
}

export interface GalleryItem {
  id: string
  src: string
  alt: string
  category: 'manicure' | 'pedicure' | 'nail-art' | 'extensions'
}

export interface Review {
  id: string
  name: string
  rating: number
  text: string
  date: string
  service: string
}

export const services: Service[] = [
  // Manicure
  {
    id: 'classic-manicure',
    name: 'Classic Manicure',
    description: 'Essential nail care including shaping, cuticle care, and polish application.',
    price: 35,
    duration: 30,
    category: 'manicure',
  },
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    description: 'Long-lasting gel polish with chip-resistant shine for up to 3 weeks.',
    price: 55,
    duration: 45,
    category: 'manicure',
  },
  {
    id: 'luxury-manicure',
    name: 'Luxury Spa Manicure',
    description: 'Premium treatment with exfoliation, mask, massage, and polish of choice.',
    price: 75,
    duration: 60,
    category: 'manicure',
  },
  // Pedicure
  {
    id: 'classic-pedicure',
    name: 'Classic Pedicure',
    description: 'Relaxing foot soak, nail shaping, cuticle care, and polish.',
    price: 45,
    duration: 45,
    category: 'pedicure',
  },
  {
    id: 'gel-pedicure',
    name: 'Gel Pedicure',
    description: 'Classic pedicure with durable gel polish finish.',
    price: 65,
    duration: 60,
    category: 'pedicure',
  },
  {
    id: 'luxury-pedicure',
    name: 'Luxury Spa Pedicure',
    description: 'Ultimate relaxation with hot stone massage, paraffin treatment, and more.',
    price: 95,
    duration: 75,
    category: 'pedicure',
  },
  // Nail Art
  {
    id: 'simple-art',
    name: 'Simple Nail Art',
    description: 'Minimalist designs, accent nails, or French tips.',
    price: 15,
    duration: 15,
    category: 'nail-art',
  },
  {
    id: 'custom-art',
    name: 'Custom Nail Art',
    description: 'Hand-painted designs, ombre, marble, or chrome effects.',
    price: 35,
    duration: 30,
    category: 'nail-art',
  },
  {
    id: 'premium-art',
    name: 'Premium 3D Art',
    description: 'Intricate 3D designs with gems, charms, and elaborate patterns.',
    price: 60,
    duration: 45,
    category: 'nail-art',
  },
  // Extensions
  {
    id: 'acrylic-full',
    name: 'Full Acrylic Set',
    description: 'Classic acrylic extensions with shape and length of your choice.',
    price: 85,
    duration: 90,
    category: 'extensions',
  },
  {
    id: 'gel-extensions',
    name: 'Gel Extensions',
    description: 'Natural-looking gel extensions, lighter and more flexible.',
    price: 95,
    duration: 90,
    category: 'extensions',
  },
  {
    id: 'acrylic-fill',
    name: 'Acrylic Fill',
    description: 'Maintenance fill for existing acrylic nails.',
    price: 55,
    duration: 60,
    category: 'extensions',
  },
]

export const galleryItems: GalleryItem[] = [
  { id: '1', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80', alt: 'Elegant nude manicure', category: 'manicure' },
  { id: '2', src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80', alt: 'Pink gel nails', category: 'manicure' },
  { id: '3', src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600&q=80', alt: 'Nail art design', category: 'nail-art' },
  { id: '4', src: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80', alt: 'Luxury pedicure treatment', category: 'pedicure' },
  { id: '5', src: 'https://images.unsplash.com/photo-1610992015732-2449b0dd2b8f?w=600&q=80', alt: 'French tip extensions', category: 'extensions' },
  { id: '6', src: 'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=600&q=80', alt: 'Abstract nail art', category: 'nail-art' },
  { id: '7', src: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&q=80', alt: 'Classic red manicure', category: 'manicure' },
  { id: '8', src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=600&q=80', alt: 'Gel extensions with art', category: 'extensions' },
]

export const reviews: Review[] = [
  {
    id: '1',
    name: 'Sarah M.',
    rating: 5,
    text: 'Absolutely love this place! The atmosphere is so relaxing and my nails always come out perfect. The attention to detail is incredible.',
    date: '2024-01-15',
    service: 'Gel Manicure',
  },
  {
    id: '2',
    name: 'Jessica L.',
    rating: 5,
    text: 'Best nail salon in Chicago! The staff is so professional and friendly. I\'ve been coming here for over a year and I\'m never disappointed.',
    date: '2024-01-10',
    service: 'Luxury Spa Pedicure',
  },
  {
    id: '3',
    name: 'Emily R.',
    rating: 5,
    text: 'The nail art here is on another level. They can do any design you can imagine and it always looks amazing. Highly recommend!',
    date: '2024-01-05',
    service: 'Custom Nail Art',
  },
  {
    id: '4',
    name: 'Michelle K.',
    rating: 5,
    text: 'Clean, beautiful salon with incredible service. My gel extensions lasted 4 weeks without any lifting. Will definitely be back!',
    date: '2023-12-28',
    service: 'Gel Extensions',
  },
  {
    id: '5',
    name: 'Amanda T.',
    rating: 5,
    text: 'Finally found my go-to nail salon! The online booking is so convenient and the quality is consistently excellent.',
    date: '2023-12-20',
    service: 'Classic Manicure',
  },
]

export const studioInfo = {
  name: 'Luxe Nails Studio',
  tagline: 'Where Art Meets Elegance',
  address: '875 N Michigan Ave, Suite 1200',
  city: 'Chicago, IL 60611',
  phone: '(312) 555-0123',
  email: 'hello@luxenails.chicago',
  hours: {
    monday: '10:00 AM - 7:00 PM',
    tuesday: '10:00 AM - 7:00 PM',
    wednesday: '10:00 AM - 7:00 PM',
    thursday: '10:00 AM - 8:00 PM',
    friday: '10:00 AM - 8:00 PM',
    saturday: '9:00 AM - 6:00 PM',
    sunday: '11:00 AM - 5:00 PM',
  },
  social: {
    instagram: 'https://instagram.com/luxenailschicago',
    facebook: 'https://facebook.com/luxenailschicago',
    pinterest: 'https://pinterest.com/luxenailschicago',
  },
}
