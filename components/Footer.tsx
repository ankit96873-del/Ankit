import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 mt-12">
      <div className="container mx-auto py-6 px-4 text-center text-gray-400">
        <p className="mb-2">Uncha Majra, Pataudi, Pin: 122503</p>
        <p>&copy; {new Date().getFullYear()} S.K Hair Saloon. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;