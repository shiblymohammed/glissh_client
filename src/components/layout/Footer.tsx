"use client";

// In src/components/Footer.tsx
import { useEffect, useState } from 'react';

const Footer = () => {
    const [currentYear, setCurrentYear] = useState(2025);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    return (
      <footer className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p>&copy; {currentYear} Glissh. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;