import React from 'react';
import type { PartnersProps } from '../types/partnerTypes';

// Import all 10 partner images
import partner01 from '../images/partners/partner01.jpg';
import partner02 from '../images/partners/partner02.jpg';
import partner03 from '../images/partners/partner03.jpg';
import partner04 from '../images/partners/partner04.jpg';
// import partner5 from '../images/partners/partner5.png';
// import partner6 from '../images/partners/partner6.png';
// import partner7 from '../images/partners/partner7.png';
// import partner8 from '../images/partners/partner8.png';
// import partner9 from '../images/partners/partner9.png';
// import partner10 from '../images/partners/partner10.png';

const Partners: React.FC<PartnersProps> = ({ 
  title = "Our Partners", 
  subtitle = "Become a Premium Partner by sponsoring Mayor Spaces Episodes" 
}) => {
  // Define partners data with imported images
  const partners = [
    { id: '1', name: 'Partner One', logo: partner01 },
    { id: '2', name: 'Partner Two', logo: partner02 },
    { id: '3', name: 'Partner Three', logo: partner03 },
    { id: '4', name: 'Partner Four', logo: partner04 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{title}</h2>
        <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
          {subtitle}
        </p>
      </div>

      {/* Partner Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
        {partners.map((partner) => (
          <div 
            key={partner.id}
            className="transition-all duration-300 flex items-center justify-center aspect-square"
          >
            <img 
              src={partner.logo} 
              alt={partner.name}
              className="w-4/5 h-4/5 object-contain"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Partners;