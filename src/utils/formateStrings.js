export function getItemCode(type, code) {
  var str = '';
  if (type === 'Service' || type === 'Consultation') str = `SER - ${code || ''}`;
  if (type === 'Package') str = `PKG - ${code || ''}`;
  if (type === 'Product') str = `Item - ${code || ''}`;
  return str;
}

export function renderOption(option) {
  var str = '';
  if (option?.tpa_information) {
    str = option?.tpa_information?.name
      ? `${option?.tpa_information?.name || ''} - (${option?.name || option?.insurance_name || ''})`
      : '';
  } else {
    str = option?.name ? `${option?.name || option?.insurance_name || ''}` : '';
  }
  return str;
}
