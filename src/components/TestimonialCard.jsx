import React from 'react';
import Card from './Card';
import { Quote } from 'lucide-react';

/**
 * TestimonialCard component to display customer testimonials.
 * @param {object} props - Component props.
 * @param {string} props.quote - The testimonial quote.
 * @param {string} props.author - The author of the testimonial.
 * @param {string} props.company - The company of the author.
 * @returns {JSX.Element} The testimonial card.
 */
function TestimonialCard({ quote, author, company }) {
  return (
    <Card animated={true} className="p-6">
      <Quote size={32} className="text-accent mb-4" />
      <p className="text-gray-700 italic mb-4">"{quote}"</p>
      <div className="font-semibold text-dark">- {author}</div>
      <div className="text-sm text-gray-500">{company}</div>
    </Card>
  );
}

export default TestimonialCard;