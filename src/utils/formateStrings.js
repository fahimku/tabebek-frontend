export function getItemCode(type, code, actualType) {
  var str = '';
  if (type === 'Service' || type === 'Consultation') {
    if (actualType === 'Insurance') {
      str = `${code || ''}`;
    } else {
      str = `SER - ${code || ''}`;
    }
  }
  if (type === 'Package') {
    if (actualType === 'Insurance') {
      str = `${code || ''}`;
    } else {
      str = `PKG - ${code || ''}`;
    }
  }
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

export function formattedKeys(obj) {
  var keyArr = [];
  if (obj) {
    keyArr = Object.keys(obj).map((key) => key.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()));
  }
  return keyArr;
}
