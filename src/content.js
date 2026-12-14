// ============================================================
//  EDIT EVERYTHING HERE. Text in [square brackets] is placeholder.
//  Images live in /public/images (see README). Add or remove items freely.

import { color } from "framer-motion"

// ============================================================
export const site = {
  name: 'PHOSMIRAI',
  logo: '/images/logo.png', // put your logo file here (PNG/SVG/WebP)
  tagline: 'Where Curiosity Becomes Capability.',
  intro: 'PHOSMIRAI is dedicated to making technology accessible through awareness, innovation and hands-on learning. We empower individuals to explore emerging technologies, develop practical skills and confidently navigate the digital future.',
}

export const about =[
  {
    title: 'The PHOSMIRAI Identity',
    text: 'PHOSMIRAI is a technology-focused organisation dedicated to building digital awareness, encouraging innovation and empowering individuals with practical technological knowledge. Through interactive learning and hands-on experiences, we make emerging technologies accessible and meaningful.'
  },
  {
    title: 'How It All Began',
    text: 'PHOSMIRAI was born from a vision to bridge the gap between learning technology and experiencing it in the real world. What began as an effort to share knowledge has grown into an initiative focused on creating awareness, nurturing curiosity and helping individuals explore the possibilities of the digital world.'
  },
  {
    title: 'The Future We Imagine',
    text: 'To create a digitally aware and technologically empowered generation that thinks creatively, embraces innovation and uses technology responsibly to shape a better future.'
  },
  {
    title: 'What Drives Us',
    text: 'To make technology education accessible through engaging workshops, practical demonstrations and awareness programmes, focusing on cybersecurity, artificial intelligence, IoT and modern web development.'
  },
  {
    title: 'Our Commitments',
    text: 'To promote cybersecurity awareness, introduce emerging technologies, encourage hands-on experimentation, develop practical digital skills, inspire creative problem-solving and empower individuals to become responsible and confident technology users.'
  }
]

// Add a new card = add a new object. Nothing else to change.
export const activities = [
  { title: 'Programmes', image: '/images/activities/image1.png', text: 'PHOSMIRAI conducts technology-oriented learning programmes designed to introduce participants to emerging technologies and develop essential digital skills. Through structured sessions, interactive demonstrations and practical activities, we encourage exploration, creativity and real-world problem-solving.', link: '#contact'},
  { title: 'IOT Workshops', image: '/images/activities/iot.png', text: 'Our IoT workshops introduce participants to the world of connected devices and smart technologies. Through hands-on activities using affordable hardware, sensors and microcontrollers, participants learn how devices communicate, collect data and interact with their surroundings while building simple working prototypes.', link: '#contact' },
  { title: 'Awareness Campaigns', image: '/images/activities/CYBER.png', text: 'We organise awareness campaigns to promote responsible technology usage and digital safety. Our cybersecurity awareness sessions cover online threats, phishing, password security, social engineering, digital privacy and safe internet practices, helping individuals become informed and responsible digital citizens.', link: '#contact' },
  { title: 'Educational Initiatives', image: '/images/activities/image2.png', text: 'PHOSMIRAI works towards making technology education accessible to students through interactive learning sessions, technology demonstrations and knowledge-sharing activities. We focus on simplifying complex concepts and inspiring students to explore technology beyond traditional classroom learning.', link: '#contact' },
  { title: 'Web Development Workshops', image: '/images/activities/WEB.png', text: 'Our web development workshops introduce participants to modern website creation using AI-powered development tools. From understanding website structure and design to building and deploying functional websites, participants gain practical experience while exploring how artificial intelligence is transforming the development process.', link: '#contact' },
  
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
