import React from 'react';
import Card from './Card';
import { Package, Truck, Globe } from 'lucide-react';

/**
 * ServiceCard component to display individual services.
 * @param {object} props - Component props.
 * @param {string} props.title - The title of the service.
 * @param {string} props.description - A brief description of the service.
 * @param {string} props.iconName - The name of the Lucide icon to display.
 * @returns {JSX.Element} The service card.
 */
function ServiceCard({ title, description, iconName }) {
  const IconComponent = {
    Package: Package,
    Truck: Truck,
    Globe: Globe,
  }[iconName];

  return (
    <Card animated={true} className="text-center p-6 flex flex-col items-center">
      {IconComponent && <IconComponent size={48} className="text-secondary mb-4" />}
      <h3 className="text-xl font-semibold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </Card>
  );
}

export default ServiceCard;