export const apptColor = (status) => {
  switch (status) {
    case 'Scheduled':
      return '#17a2b8';
    case 'Visited':
      return '#BC8F8F';
    case 'Cancelled':
      return '#CD0202';
    case 'Completed':
      return '#12ac3e';
    case 'In Progress':
      return '#008080';
    case 'No Show':
      return '#483D8B';
    case 'Confirmed':
      return '#483D8B';
    default:
      return '#FFC0CB';
  }
};
