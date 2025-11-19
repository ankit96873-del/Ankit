
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import Button from '../components/Button';

const BookingPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    service: '',
    time: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would send this data to a server
    console.log('Booking submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-lg mx-auto bg-gray-800 p-8 rounded-lg shadow-lg text-center">
        <h1 className="text-3xl font-bold font-serif text-amber-400 mb-4">Thank You!</h1>
        <p className="text-gray-300">Your booking request has been sent. We will contact you shortly to confirm your appointment.</p>
        <Button onClick={() => setIsSubmitted(false)} className="mt-6">Make Another Booking</Button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-serif text-amber-400">Book an Appointment</h1>
        <p className="mt-2 text-lg text-gray-300">We look forward to seeing you.</p>
      </div>
      <form onSubmit={handleSubmit} className="bg-gray-800 p-8 rounded-lg shadow-lg space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300">Full Name</label>
          <input type="text" name="name" id="name" required value={formData.name} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm p-3" />
        </div>
        <div>
          <label htmlFor="mobile" className="block text-sm font-medium text-gray-300">Mobile Number</label>
          <input type="tel" name="mobile" id="mobile" required value={formData.mobile} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm p-3" />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-300">Service</label>
          <select id="service" name="service" required value={formData.service} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm p-3">
            <option value="">Select a service</option>
            {SERVICES.map(s => <option key={s.name} value={s.name}>{s.name} - {s.price}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="time" className="block text-sm font-medium text-gray-300">Preferred Date & Time</label>
          <input type="datetime-local" name="time" id="time" required value={formData.time} onChange={handleChange} className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500 sm:text-sm p-3" />
        </div>
        <div>
          <Button type="submit" className="w-full flex justify-center">Send Booking Request</Button>
        </div>
      </form>
    </div>
  );
};

export default BookingPage;
