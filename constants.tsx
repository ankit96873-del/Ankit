// FIX: Import React to resolve 'Cannot find namespace React' error for SVG component props.
import React from 'react';
import type { Hairstyle, Service, Booking } from './types';

const CutIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
  </svg>
);

const ColorIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.118A2.25 2.25 0 0 1 .8 16.512a3 3 0 0 0 5.78-1.128m2.354 1.128a3 3 0 0 0 5.78 1.128 2.25 2.25 0 0 1 2.475 2.118 2.25 2.25 0 0 1-4.725 0 3 3 0 0 0-5.78-1.128m-2.354-1.128a3 3 0 0 0-5.78-1.128 2.25 2.25 0 0 1-2.475-2.118 2.25 2.25 0 0 1 .858-2.118l.22-.11a3 3 0 0 0 4.128-.62a3 3 0 0 0-5.78-1.128 2.25 2.25 0 0 1-2.475-2.118 2.25 2.25 0 0 1 .858-2.118l.22-.11a3 3 0 0 0 4.128-.621m2.354 6.75a3 3 0 0 0 5.78-1.128 2.25 2.25 0 0 1 2.475-2.118 2.25 2.25 0 0 1 .858 2.118l-.22.11a3 3 0 0 0-4.128.62 3 3 0 0 0 5.78 1.128 2.25 2.25 0 0 1 2.475 2.118 2.25 2.25 0 0 1-4.725 0 3 3 0 0 0-5.78 1.128m2.354-1.128" />
    </svg>
  );

const SpaIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm4.5 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Z" />
    </svg>
);

export const SERVICES: Service[] = [
  { name: 'Haircut', description: 'Classic and modern styles, tailored to you.', price: '$30+', icon: CutIcon },
  { name: 'Beard Trim', description: 'Shape, trim, and style your beard to perfection.', price: '$15+', icon: CutIcon },
  { name: 'Hair Color', description: 'From subtle highlights to bold new colors.', price: '$70+', icon: ColorIcon },
  { name: 'Facial', description: 'Rejuvenate your skin with our custom facials.', price: '$50+', icon: SpaIcon },
  { name: 'Spa Treatment', description: 'Relax and unwind with our premium spa services.', price: '$80+', icon: SpaIcon },
];

export const HAIRSTYLES: Hairstyle[] = [
  { name: 'Wavy Bob', description: 'a chic wavy bob haircut', image: 'https://images.unsplash.com/photo-1589156229687-493e8a572d1f?q=80&w=300&h=300&fit=crop' },
  { name: 'Long & Straight', description: 'long, sleek, and straight hair', image: 'https://images.unsplash.com/photo-1615291244924-9b657a8a135a?q=80&w=300&h=300&fit=crop' },
  { name: 'Pixie Cut', description: 'a short and stylish pixie cut', image: 'https://images.unsplash.com/photo-1617195924978-1a5b8f1c4e7f?q=80&w=300&h=300&fit=crop' },
  { name: 'Curly Shag', description: 'a voluminous curly shag hairstyle', image: 'https://images.unsplash.com/photo-1595152435427-48a0a8b39031?q=80&w=300&h=300&fit=crop' },
  { name: 'Modern Mullet', description: 'a trendy modern mullet', image: 'https://images.unsplash.com/photo-1629878252219-94d8f7cb3e1c?q=80&w=300&h=300&fit=crop' },
  { name: 'Buzz Cut', description: 'a clean and sharp buzz cut', image: 'https://images.unsplash.com/photo-1621605523553-3f1a4e2c2f61?q=80&w=300&h=300&fit=crop' },
  { name: 'Slick Back', description: 'a classic slicked-back hairstyle for men', image: 'https://images.unsplash.com/photo-1620712270383-3c9780517551?q=80&w=300&h=300&fit=crop' },
  { name: 'Afro', description: 'a full and natural afro hairstyle', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&h=300&fit=crop' },
];

export const MOCK_BOOKINGS: Booking[] = [
    { id: 1, name: 'John Doe', mobile: '555-1234', service: 'Haircut', time: '2024-08-01 10:00 AM', status: 'Confirmed' },
    { id: 2, name: 'Jane Smith', mobile: '555-5678', service: 'Hair Color', time: '2024-08-01 11:30 AM', status: 'Completed' },
    { id: 3, name: 'Peter Jones', mobile: '555-8765', service: 'Beard Trim', time: '2024-08-02 02:00 PM', status: 'Confirmed' },
    { id: 4, name: 'Mary Williams', mobile: '555-4321', service: 'Facial', time: '2024-08-02 03:00 PM', status: 'Pending' },
];