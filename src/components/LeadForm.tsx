import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { submitLead, Lead } from '../lib/supabase';

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  selectedService: string;
  companyName: string;
  problems: string;
  additionalInfo: string;
}

const LeadForm: React.FC<LeadFormProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    selectedService: '',
    companyName: '',
    problems: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const serviceOptions = [
    '24/7 Sales Receptionist',
    'AI Phone Agent',
    'Email Automation - Lead Gen',
    'Social media automation',
    '24/7 Customer Support Agent'
  ];

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.selectedService) {
      newErrors.selectedService = 'Please select a service';
    }

    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.problems.trim()) {
      newErrors.problems = 'Please describe the problems you\'re looking to solve';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Prepare data for Supabase
      const leadData: Omit<Lead, 'id' | 'created_at' | 'updated_at'> = {
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        selected_service: formData.selectedService,
        company_name: formData.companyName.trim(),
        problems: formData.problems.trim(),
        additional_info: formData.additionalInfo.trim()
      };
      
      // Submit to Supabase
      const result = await submitLead(leadData);
      console.log('Lead submitted successfully:', result);
      
      // Show success message or redirect
      alert('Thank you for your interest! We\'ll be in touch within 24 hours.');
      
      // Reset form and close
      setFormData({
        name: '',
        email: '',
        selectedService: '',
        companyName: '',
        problems: '',
        additionalInfo: ''
      });
      onClose();
    } catch (error) {
      console.error('Error submitting lead:', error);
      alert('There was an error submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-700">
          <div>
            <h2 className="font-geist-mono text-lg sm:text-xl font-semibold text-white uppercase tracking-wider">
              Get Started with AI Automation
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-1">
              Tell us about your needs and we'll create a custom solution for your business
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-2"
            aria-label="Close form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border rounded-sm text-white placeholder-gray-500 text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         transition-all duration-200 ${
                           errors.name ? 'border-red-500' : 'border-gray-600 hover:border-gray-500'
                         }`}
            />
            {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter your business email"
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border rounded-sm text-white placeholder-gray-500 text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         transition-all duration-200 ${
                           errors.email ? 'border-red-500' : 'border-gray-600 hover:border-gray-500'
                         }`}
            />
            {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Selected Service */}
          <div>
            <label htmlFor="selectedService" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              Selected Service *
            </label>
            <select
              id="selectedService"
              name="selectedService"
              value={formData.selectedService}
              onChange={handleInputChange}
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border rounded-sm text-white text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         transition-all duration-200 ${
                           errors.selectedService ? 'border-red-500' : 'border-gray-600 hover:border-gray-500'
                         }`}
            >
              <option value="">Select a service</option>
              {serviceOptions.map((service) => (
                <option key={service} value={service} className="bg-gray-800">
                  {service}
                </option>
              ))}
            </select>
            {errors.selectedService && <p className="text-red-400 text-xs mt-1">{errors.selectedService}</p>}
          </div>

          {/* Company Name */}
          <div>
            <label htmlFor="companyName" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              id="companyName"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              placeholder="Enter your company name"
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border rounded-sm text-white placeholder-gray-500 text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         transition-all duration-200 ${
                           errors.companyName ? 'border-red-500' : 'border-gray-600 hover:border-gray-500'
                         }`}
            />
            {errors.companyName && <p className="text-red-400 text-xs mt-1">{errors.companyName}</p>}
          </div>

          {/* Problems */}
          <div>
            <label htmlFor="problems" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              What problems are you looking to solve? *
            </label>
            <textarea
              id="problems"
              name="problems"
              value={formData.problems}
              onChange={handleInputChange}
              rows={4}
              placeholder="Describe the challenges you're facing and how AI automation could help your business..."
              className={`w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border rounded-sm text-white placeholder-gray-500 text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         transition-all duration-200 resize-vertical ${
                           errors.problems ? 'border-red-500' : 'border-gray-600 hover:border-gray-500'
                         }`}
            />
            {errors.problems && <p className="text-red-400 text-xs mt-1">{errors.problems}</p>}
          </div>

          {/* Additional Information */}
          <div>
            <label htmlFor="additionalInfo" className="block text-xs sm:text-sm font-medium text-gray-300 mb-2">
              Additional Information
            </label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleInputChange}
              rows={3}
              placeholder="Any additional details about your business, timeline, or specific requirements..."
              className="w-full px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-600 rounded-sm text-white placeholder-gray-500 text-sm sm:text-base
                         focus:outline-none focus:ring-2 focus:ring-white/20 focus:border-transparent
                         hover:border-gray-500 transition-all duration-200 resize-vertical"
            />
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-gray-400 hover:text-white transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-white text-black px-6 sm:px-8 py-3 rounded-sm font-medium uppercase tracking-wider text-sm
                         hover:bg-gray-100 transition-all duration-300 transform hover:scale-105
                         disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                         flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin"></div>
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Request</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;