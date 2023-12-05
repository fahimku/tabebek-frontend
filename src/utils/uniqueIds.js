import { v4 as uuidv4 } from 'uuid';

export const generateUniqueId = () => {
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are zero-based
  const day = String(currentDate.getDate()).padStart(2, '0');
  const hours = String(currentDate.getHours()).padStart(2, '0');
  const minutes = String(currentDate.getMinutes()).padStart(2, '0');
  const seconds = String(currentDate.getSeconds()).padStart(2, '0');

  const uniqueId = `${year}${month}${day}${hours}${minutes}${seconds}${uuidv4()}`;

  return uniqueId;
};
