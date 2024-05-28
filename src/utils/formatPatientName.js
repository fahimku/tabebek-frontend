// ----------------------------------------------------------------------

export function fPatientName(option) {
  return option
    ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
        option?.family_name || ''
      }  ${option?.iqama_id_no || ''}  ${option?.phone || ''}`
    : '';
}
