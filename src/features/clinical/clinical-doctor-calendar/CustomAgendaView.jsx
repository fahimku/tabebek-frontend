import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import { Table, TableBody, TableCell, TableContainer, TableRow } from '@mui/material';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { fTimeString } from 'src/utils/formatTime';
import { checkAptColor } from '../ClinicalMain';
import { Navigate } from 'react-big-calendar';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { handleClinicalReset } from '../config/ClinicalSlice';
import { useDispatch } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const AgendaTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_section_module } = roleHasPermissionList;
  return (
    <>
      <TableContainer>
        <Table sx={{ border: '1px solid #d9d9d9' }} aria-labelledby="tableTitle" size="small">
          <TableBody>
            <TableRow
              sx={{
                backgroundColor: '#eee',
              }}
            >
              <TableCell colSpan={3}>
                <h4>{moment(tableData[0]?.start).format('MMMM DD, YYYY')}</h4>
              </TableCell>
            </TableRow>
            {tableData?.map((row) => {
              const t1 = toSeconds(row?.appointment_time);
              const t2 = t1 + Number(row?.duration) * 60;
              const fName = row?.patient_information?.first_name || '';
              const mName = row?.patient_information?.middle_name || '';
              const lName = row?.patient_information?.family_name || '';
              const pName = `${fName} ${mName} ${lName}`;

              const tText = (
                <>
                  {`${row?.appointment_status}: ${pName}, ${row?.service_type}, `}
                  <span
                    style={{
                      color: row?.patient_information?.gender === 'Male' ? '#49d364' : '#f33cc7',
                    }}
                  >
                    {row?.patient_information?.gender || ''}
                  </span>
                </>
              );
              return (
                <TableRow key={row.name} hover>
                  <TableCell
                    sx={{
                      width: '150px',
                    }}
                  >
                    {`${fTimeString(row?.appointment_time)} - ${fTimeString(toHoursAndMinutes(t2))}`}
                  </TableCell>
                  <TableCell
                    sx={{
                      width: '30px',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        width: '10px',
                        height: '10px',
                        borderRadius: '5px',
                        backgroundColor: checkAptColor(row?.appointment_status),
                      }}
                    ></span>
                  </TableCell>
                  <TableCell
                    sx={{
                      cursor: 'pointer',
                    }}
                    onClick={() => {
                      if (clinical_section_module?.view && row?.appointment_status !== 'Cancelled') {
                        dispatch(handleClinicalReset());
                        navigate(`/clinical/patient-view/${row?.id}/${row?.patient_id}#invest-proced`);
                      }
                    }}
                  >
                    <CustomTableCell value={tText} />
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

export default function CustomAgendaView({
  date,
  localizer,
  max = localizer.endOf(new Date(), 'day'),
  min = localizer.startOf(new Date(), 'day'),
  scrollToTime = localizer.startOf(new Date(), 'day'),
  events,
  ...props
}) {
  const { aptClinicList } = useSelector((state) => state.ClinicalSlice);
  console.log(events);
  const today = moment().startOf('day').toDate();
  const dayEvents = aptClinicList?.data?.filter((event) => moment(event.start).isSame(today, 'day'));

  return <AgendaTable tableData={dayEvents} />;
}

CustomAgendaView.propTypes = {
  date: PropTypes.instanceOf(Date).isRequired,
  localizer: PropTypes.object,
  max: PropTypes.instanceOf(Date),
  min: PropTypes.instanceOf(Date),
  scrollToTime: PropTypes.instanceOf(Date),
};

CustomAgendaView.range = (date, { localizer }) => {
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

CustomAgendaView.navigate = (date, action, { localizer }) => {
  switch (action) {
    case Navigate.PREVIOUS:
      return localizer.add(date, -3, 'day');

    case Navigate.NEXT:
      return localizer.add(date, 3, 'day');

    default:
      return date;
  }
};

CustomAgendaView.title = (date, { localizer }) => {
  const [start, ...rest] = CustomAgendaView.range(date, { localizer });
  return localizer.format({ start, end: rest.pop() }, 'dayRangeHeaderFormat');
};
