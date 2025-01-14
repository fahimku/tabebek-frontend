import React from 'react';
import ApptCard from './ApptCard';
import BlockCard from './BlockCard';
import ClassCard from './ClassCard';

const ApptEvents = (prop) => {
  return (
    <>
      {prop?.event?.appointment_id ? (
        <ApptCard event={prop?.event} />
      ) : prop?.event?.class_id ? (
        <ClassCard event={prop?.event} />
      ) : (
        <BlockCard event={prop?.event} />
      )}
    </>
  );
};
export default ApptEvents;
