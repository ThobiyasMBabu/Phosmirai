// ============================================================
//  EDIT EVERYTHING HERE. Text in [square brackets] is placeholder.
//  Images live in /public/images (see README). Add or remove items freely.

import { color } from "framer-motion"

// ============================================================
export const site = {
  name: 'PHOSMIRAI',
  logo: '/images/logo.png', // put your logo file here (PNG/SVG/WebP)
  tagline: 'Empowering Minds Securing Digital Lives.',
  intro: 'Phosmirai is a cybersecurity awareness and digital education organisation dedicated to building a safer digital society through knowledge, awareness, and practical learning.',
}

export const about = [
   {
    title: 'Cybersecurity Education & Awareness',
    text: 'Phosmirai is a cybersecurity awareness and digital education organisation committed to building a safer and more informed digital society. We focus on delivering accessible cybersecurity education, practical knowledge, and real-world awareness to students and young individuals, helping them understand, identify, and respond to the challenges of the digital world.'
  },
  {
    title: 'Making Digital Safety Accessible',
    text: 'Phosmirai was founded with a vision to make cybersecurity awareness accessible to everyone, starting with the younger generation. Recognising the growing importance of digital safety in everyday life, we set out to bridge the gap between technical knowledge and practical understanding. What began as a passion for technology and awareness has evolved into an organisation dedicated to educating, empowering, and inspiring responsible digital citizens.'
  },
  {
    title: 'A Digitally Empowered Society',
    text: 'To create a digitally empowered society where individuals possess the knowledge, awareness, and confidence to navigate the digital world securely, responsibly, and independently.'
  },
  {
    title: 'Practical Cybersecurity Education',
    text: 'To make cybersecurity education accessible, engaging, and practical through awareness programmes, interactive sessions, live demonstrations, and real-world learning experiences. We strive to equip the next generation with the skills and awareness needed to recognise digital threats and make informed decisions online.'
  },
  {
    title: 'Responsible Digital Citizens',
    text: 'To promote cybersecurity awareness among school students and communities, educate individuals about emerging cyber threats and online fraud, encourage safe and responsible internet practices, demonstrate practical security techniques, strengthen digital literacy, and inspire the next generation to become informed and responsible digital citizens.'
  }
]

// Add a new card = add a new object. Nothing else to change.
export const activities = [
  { title: 'Programmes', image: '/images/activities/image1.png', text: '[Describe your programmes.]', link: '#contact'},
  { title: 'Workshops', image: '/images/activities/image.png', text: '[Describe your workshops.]', link: '#contact' },
  { title: 'Awareness Campaigns', image: '/images/activities/image2.png', text: '[Describe your campaigns.]', link: '#contact' },
  { title: 'Educational Initiatives', image: '/images/activities/image2.png', text: '[Describe your initiatives.]', link: '#contact' },
  { title: 'Community Activities', image: '/images/activities/image1.png', text: '[Describe your activities.]', link: '#contact' },
  { title: 'Other Initiatives', image: '/images/activities/image2.png', text: '[Describe other initiatives.]', link: '#contact' },
]

// ratio: 'aspect-[4/5]' | 'aspect-square' | 'aspect-[4/3]' | 'aspect-[3/4]'
export const gallery = [
  { src: '/images/gallery/j1 (1).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[4/5]' },
  { src: '/images/gallery/j1 (2).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[4/3]' },
  { src: '/images/gallery/j1 (3).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-square' },
  { src: '/images/gallery/j1 (4).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[3/4]' },
  { src: '/images/gallery/j1 (5).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[4/3]' },
  { src: '/images/gallery/j1 (6).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[4/5]' },
  { src: '/images/gallery/j1 (7).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-square' },
  { src: '/images/gallery/j1 (8).jpeg', caption: 'Phosmirai', category: '', ratio: 'aspect-[4/3]' },
]

export const contact = {
  email: 'phosmirai23@gmail.com',
  phone: '+91 8075588394 , +91 9605933605',
  location: 'Angamaly, Kerala, India',
  // icon: 'instagram' | 'linkedin' | 'globe'. Remove or add freely.
  socials: [
    { label: 'Instagram', icon: 'instagram', href: '#' },
    { label: 'LinkedIn', icon: 'linkedin', href: '#' },
    { label: 'Website', icon: 'globe', href: '#' },
  ],
  // Optional: paste a free Formspree/Getform URL to receive messages by email.
  formEndpoint: '',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'what', label: 'What We Do' },
  { id: 'journey', label: 'Our Journey' },
  { id: 'contact', label: 'Contact Us' },
]
