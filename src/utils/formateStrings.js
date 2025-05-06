export function getItemCode(type, code) {
  var str = '';
  if (type === 'Service' || type === 'Consultation') str = `SER - ${code || ''}`;
  if (type === 'Package') str = `PKG - ${code || ''}`;
  if (type === 'Product') str = `Item - ${code || ''}`;
  return str;
}
