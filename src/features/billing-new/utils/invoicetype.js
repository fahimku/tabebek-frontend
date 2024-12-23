export const getInvoiceType = (type) => {
  switch (type) {
    case 'Cash':
      return 'Cash';
    case 'Insurance':
      return 'Insurance';
    case 'Credit':
      return 'Credit';
    case 'Cash Insurance':
      return 'Insurance';
    case 'Cash Credit':
      return 'Credit';
    case 'Credit Insurance':
      return 'Insurance';
    case 'Credit Performa':
      return 'Credit';
    case 'Insurance Performa':
      return 'Insurance';
  }
};
