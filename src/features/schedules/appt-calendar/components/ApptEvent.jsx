import { t } from 'i18next';
import React from 'react';

const ApptCalendarEvent = ({ event }) => {
  // console.log(event, 'ASF');
  const pMRN = event?.patient_information?.patient_mrn || '';
  const fName = event?.patient_information?.first_name || '';
  const mName = event?.patient_information?.middle_name || '';
  const lName = event?.patient_information?.family_name || '';
  const pName = `${pMRN} - ${fName} ${mName} ${lName}`;

  return (
    <div>
      {`${event?.appt_status_information?.name || ''}: ${pName}, ${t('service_unit')}: ${event?.service_type}, `}
      <span
        style={{
          color: event?.patient_information?.gender === 'Male' ? '#49d364' : '#f33cc7',
        }}
      >
        {event?.patient_information?.gender || ''}
      </span>
    </div>
  );
};
export default ApptCalendarEvent;
