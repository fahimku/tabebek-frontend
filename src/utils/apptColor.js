export const apptColor = (status) => {
  switch (status) {
    case 'Scheduled':
      return '#17a2b8c2';
    case 'Visited':
      return '#BC8F8F';
    case 'Cancelled':
      return '#CD0202';
    case 'Completed':
      return '#12ac3ecc';
    case 'In Progress':
      return '#008080c2';
    case 'No Show':
      return '#b592ff';
    case 'Confirmed':
      return '#b592ff';
    default:
      return '#FFC0CB';
  }
};
