// FIX: Import React to resolve 'Cannot find namespace React' and 'Cannot find namespace JSX' errors.
import React from 'react';

export type Page = 'home' | 'try-on' | 'services' | 'booking' | 'admin';

export interface Hairstyle {
  name: string;
  description: string;
  image: string;
}

export interface Service {
  name: string;
  description: string;
  price: string;
  // FIX: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error in a .ts file.
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
}

export interface Booking {
    id: number;
    name: string;
    mobile: string;
    service: string;
    time: string;
    status: 'Confirmed' | 'Pending' | 'Completed';
}