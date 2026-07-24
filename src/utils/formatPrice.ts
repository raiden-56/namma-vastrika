export const formatPrice = (price: number, currency = '₹'): string => {
  return `${currency}${price.toLocaleString('en-IN')}`;
};

export const calculateDiscount = (originalPrice: number, salePrice: number): number => {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
};
