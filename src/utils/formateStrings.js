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
    str = option?.tpa_information?.customer_code
      ? `${option?.tpa_information?.customer_code} - ${option?.tpa_information?.name || ''} - (${option.code || option?.insurance_code || ''} - ${option?.name || option?.insurance_name || ''})`
      : '';
  } else {
    str =
      option?.code || option?.insurance_code
        ? `${option.code || option?.insurance_code || ''} - ${option?.name || option?.insurance_name || ''}`
        : '';
  }
  return str;
}
