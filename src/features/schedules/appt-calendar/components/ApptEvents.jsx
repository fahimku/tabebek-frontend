import React from 'react';
import ApptCard from './ApptCard';
import BlockCard from './BlockCard';
import ClassCard from './ClassCard';

const ApptEvents = ({ event }) => {
  return (
    <>
      {event?.appointment_id ? (
        <ApptCard event={event} />
      ) : event?.class_id ? (
        <ClassCard event={event} />
      ) : (
        <BlockCard event={event} />
      )}
    </>
  );
};
export default ApptEvents;
