import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { IconButton, Table, TableBody, TableCell, TableContainer, TableRow, Typography } from '@mui/material';
import { fTimeString } from 'src/utils/formatTime';
import { Navigate } from 'react-big-calendar';
import { useSelector } from 'react-redux';
import { checkAptColor } from 'src/features/clinical/ClinicalMain';
import { handleCalSlot, setApptModal } from '../../add-update-appt/config/AddUpdateApptSlice';
import { useDispatch } from 'react-redux';
import { handleAptBlockList } from '../config/ApptCalendarSlice';
import InsertCommentIcon from '@mui/icons-material/InsertComment';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';

const AgendaTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { selectedDay, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);

  const handleOpenAppt = (row) => {
    if (row?.appointment_id) {
      dispatch(setApptModal(true));
      dispatch(
        handleCalSlot({
          check: 'event',
          sObj: row,
        })
      );
      // if (apptFilterObj?.staff_id?.allow_multiple_appointments === 0) {
      //   dispatch(handleAptBlockList({ type: 'update', event: row }));
      // }
    }
  };
  return (
    <>
      <TableContainer sx={agendaStyle}>
        <Table aria-labelledby="tableTitle" size="small">
          <TableBody>
            <TableRow className="row1">
              <TableCell colSpan={3}>
                <h4>{moment(selectedDay).format('MMMM DD, YYYY')}</h4>
              </TableCell>
            </TableRow>
            {tableData?.map((row) => {
              const pMRN = row?.patient_information?.patient_mrn || '';
              const fName = row?.patient_information?.first_name || '';
              const mName = row?.patient_information?.middle_name || '';
              const lName = row?.patient_information?.family_name || '';
              const pName = `${pMRN} - ${fName} ${mName} ${lName}`;

              const pText = (
                <>
                  {`Appt - ${row?.appointment_id} , ${row?.appt_status_information?.name || ''}: ${pName}, ${t('service_type')}: ${row?.service_type_information?.name || ''} , `}
                  {row?.is_recurring_appt && (
                    <HtmlTooltip
                      title={
                        <Typography color="inherit" variant="caption">
                          Recurring Appointment
                        </Typography>
                      }
                    >
                      <IconButton size="small">
                        ®
                      </IconButton>
                    </HtmlTooltip>
                  )}
                  <span
                    style={{
                      color: row?.patient_information?.gender === 'Male' ? '#49d364' : '#f33cc7',
                    }}
                  >
                    {` ${row?.patient_information?.gender}` || ''}
                  </span>
                </>
              );

              return (
                <TableRow key={row.name} hover>
                  <TableCell className="timeCell">
                    {`${fTimeString(row?.start_time)} - ${fTimeString(row?.end_time)}`}
                  </TableCell>
                  <TableCell className="statusDot">
                    <span
                      style={{
                        backgroundColor: row?.appt_status_information?.colour,
                      }}
                    ></span>
                  </TableCell>
                  <TableCell className="textStyle" onClick={() => handleOpenAppt(row)}>
                    {row?.appointment_id ? pText : row?.class_id ? row?.title : row?.title}
                    {row?.comment && (
                      <HtmlTooltip
                        title={
                          <Typography color="inherit" variant="caption">
                            {row?.comment}
                          </Typography>
                        }
                      >
                        <IconButton sx={msgStyle}>
                          <InsertCommentIcon />
                        </IconButton>
                      </HtmlTooltip>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default function ApptCalendarAgenda({
  date,
  localizer,
  max = localizer.endOf(new Date(), 'day'),
  min = localizer.startOf(new Date(), 'day'),
  scrollToTime = localizer.startOf(new Date(), 'day'),
  events,
  ...props
}) {
  const { CalendarApptListView } = useSelector((state) => state.ApptCalendarSlice);
  // const today = moment().startOf('day').toDate();
  // const dayEvents = CalendarApptListView?.filter((event) => moment(event.start).isSame(today, 'day'));
  // console.log(CalendarApptListView, 'CalendarApptListView');

  return <AgendaTable tableData={CalendarApptListView} />;
}

ApptCalendarAgenda.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  localizer: PropTypes.object,
  max: PropTypes.instanceOf(Date),
  min: PropTypes.instanceOf(Date),
  scrollToTime: PropTypes.instanceOf(Date),
};

ApptCalendarAgenda.range = (date, { localizer }) => {
  const start = date;
  const end = localizer.add(start, 0, 'day');

  let current = start;
  const range = [];

  while (localizer.lte(current, end, 'day')) {
    range.push(current);
    current = localizer.add(current, 1, 'day');
  }

  return range;
};

ApptCalendarAgenda.navigate = (date, action, { localizer }) => {
  switch (action) {
    case Navigate.PREVIOUS:
      return localizer.add(date, -3, 'day');

    case Navigate.NEXT:
      return localizer.add(date, 3, 'day');

    default:
      return date;
  }
};

ApptCalendarAgenda.title = (date) => {
  return moment(date).format('MMMM DD, YYYY');
};

const agendaStyle = {
  '.MuiTable-root': {
    border: '1px solid #d9d9d9',
    '.row1': {
      backgroundColor: '#eee',
    },
    '.timeCell': {
      width: '200px',
    },
    '.statusDot': {
      width: '30px',
      span: {
        display: 'inline-block',
        width: '10px',
        height: '10px',
        borderRadius: '5px',
      },
    },
    '.textStyle': {
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer',
    },
    '.MuiTableCell-root': {
      fontSize: '14px !important',
      fontWeight: '600 !important',
    },
  },
};

const msgStyle = {
  '.MuiSvgIcon-root': {
    fontSize: '1rem',
    margin: '3px',
    fill: 'gray',
  },
};
