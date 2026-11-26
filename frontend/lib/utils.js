import { format } from 'date-fns';

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '৳0.00';
  return '৳' + Number(amount).toLocaleString('en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const formatDate = (dateString, formatStr = 'MMM dd, yyyy') => {
  if (!dateString) return '';
  return format(new Date(dateString), formatStr);
};

export const getStatusColor = (status) => {
  const s = status?.toLowerCase();
  switch (s) {
    case 'active':
    case 'completed':
    case 'confirmed':
    case 'accepted':
    case 'resolved':
      return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
    case 'pending':
    case 'placed':
    case 'open':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
    case 'suspended':
    case 'cancelled':
    case 'rejected':
    case 'inactive':
    case 'banned':
      return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
    case 'rented':
    case 'sold':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
  }
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const getConditionLabel = (condition) => {
  const map = {
    new: 'Brand New',
    like_new: 'Like New',
    good: 'Good',
    fair: 'Fair',
    poor: 'Poor'
  };
  return map[condition?.toLowerCase()] || condition;
};
