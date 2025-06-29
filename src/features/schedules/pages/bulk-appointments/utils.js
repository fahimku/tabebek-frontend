export const CheckBulkDate = (date1, date2) => {
  let selectedDate = null;
  let source = '';

  if (date1.isValid() && date2.isValid()) {
    if (date1.isBefore(date2)) {
      selectedDate = date1;
      source = 'Policy Expiry Date';
    } else {
      selectedDate = date2;
      source = 'Approval Expiry Date';
    }
  } else if (date1.isValid()) {
    selectedDate = date1;
    source = 'Policy Expiry Date';
  } else if (date2.isValid()) {
    selectedDate = date2;
    source = 'Approval Expiry Date';
  }

  return {
    date: selectedDate,
    title: source,
  };
};
