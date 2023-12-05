import React, { useState, useEffect } from 'react';
import { Button, TextField, Typography, Grid, Modal, Box } from '@mui/material';
import {
  cancelIconStyle,
  customInput,
  customTable,
  iconStyle,
  modalMain,
  tableCellIcons,
  title,
} from '../../../comapny-profile/profile.style';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { useDispatch, useSelector } from 'react-redux';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import CancelIcon from '@mui/icons-material/Cancel';
import { toast } from 'react-toastify';
import {
  AddPublicHolidays,
  DeletePublicHolidays,
  GetPublicHolidays,
  UpdatePublicHolidays,
} from '../config/BusinessUnitApi';
import MuiPagination from '../../../../components/form/MuiPagination';
import NoData from '../../../../components/ui/NoData';
import MuiModal from '../../../../components/ui/MuiModal';
import { t } from 'i18next';

const PublicHolidayModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { singleBusinessUnitData, holidaysList } = useSelector((state) => state.BusinessUnitProfileSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [holidayObj, setHolidayObj] = useState({
    business_unit_id: singleBusinessUnitData?.id,
    description: '',
    start_date: null,
    end_date: null,
  });
  const [holidayMode, setHolidayMode] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    id: singleBusinessUnitData?.id,
    pagination: {
      start_point: page1,
      limit: rowsPerPage1,
    },
  };

  useEffect(() => {
    setHolidayObj({
      ...holidayObj,
      business_unit_id: singleBusinessUnitData?.id,
    });
    dispatch(GetPublicHolidays(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeletePublicHolidays(actionId)).then(() => {
        dispatch(GetPublicHolidays(body));
        setIsConfirm(false);
        setOpenDelete(false);
        setHolidayMode(null);
      });
    }
  }, [isConfirm]);

  const handleUpdateView = (selectedItem) => {
    setHolidayObj({
      business_unit_id: singleBusinessUnitData?.id,
      description: selectedItem?.description,
      start_date: selectedItem?.start_date,
      end_date: selectedItem?.end_date,
    });
    setHolidayMode(selectedItem?.id);
  };

  const handleHolidays = () => {
    if (holidayMode !== null) {
      dispatch(UpdatePublicHolidays({ id: holidayMode, holidayObj })).then(() => {
        dispatch(GetPublicHolidays(body));
        setHolidayObj({
          business_unit_id: singleBusinessUnitData?.id,
          description: '',
          start_date: null,
          end_date: null,
        });
        setHolidayMode(null);
      });
    } else {
      dispatch(AddPublicHolidays(holidayObj)).then(() => {
        dispatch(GetPublicHolidays(body));
        setHolidayObj({
          business_unit_id: singleBusinessUnitData?.id,
          description: '',
          start_date: null,
          end_date: null,
        });
      });
    }
  };

  return (
    <Modal
      open={open}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
      sx={{
        overflowY: 'scroll',
      }}
    >
      <Box sx={modalMain}>
        <CancelIcon
          sx={cancelIconStyle}
          onClick={() => {
            close();
            setHolidayObj({
              business_unit_id: singleBusinessUnitData?.id,
              description: '',
              start_date: null,
              end_date: null,
            });
          }}
        />
        <Grid
          container
          spacing={5}
          sx={{
            marginBottom: '2rem',
          }}
        >
          <Grid item xs={12}>
            <Typography variant="h5" sx={title}>
              Public Holiday
            </Typography>
          </Grid>
          <Grid item xs={12} lg={4}>
            <TextField
              fullWidth
              focused
              sx={customInput}
              label="Description"
              variant="outlined"
              size="small"
              name="description"
              value={holidayObj.description}
              onChange={(e) => setHolidayObj({ ...holidayObj, description: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} lg={4}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="Start Date"
                name="start_date"
                views={['day']}
                inputFormat="DD-MM-YYYY"
                maxDate={holidayObj.end_date}
                value={holidayObj.start_date}
                onChange={(newValue) =>
                  setHolidayObj({
                    ...holidayObj,
                    start_date: newValue.$d.toLocaleDateString(),
                  })
                }
                renderInput={(params) => <TextField sx={customInput} fullWidth size="small" focused {...params} />}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} lg={4}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                label="End Date"
                name="end_date"
                inputFormat="DD-MM-YYYY"
                views={['day']}
                minDate={holidayObj.start_date}
                value={holidayObj.end_date}
                onChange={(newValue) =>
                  setHolidayObj({
                    ...holidayObj,
                    end_date: newValue.$d.toLocaleDateString(),
                  })
                }
                renderInput={(params) => <TextField sx={customInput} fullWidth size="small" focused {...params} />}
              />
            </LocalizationProvider>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <Button
              variant="contained"
              size="small"
              sx={{
                fontSize: '12px',
                height: '40px',
                marginRight: { xs: '0', md: '1rem' },
                width: { xs: '100%', md: '8rem' },
                float: 'left',
              }}
              onClick={handleHolidays}
            >
              {holidayMode ? 'Update' : 'Save'}
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: '12px',
                height: '40px',
                width: { xs: '100%', md: '8rem' },
                float: 'left',
                backgroundColor: '#FF706F',
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => {
                setHolidayObj({
                  business_unit_id: singleBusinessUnitData?.id,
                  description: '',
                  start_date: null,
                  end_date: null,
                });
                setHolidayMode(null);
              }}
            >
              Reset
            </Button>
          </Grid>
        </Grid>
        {holidaysList?.total_rows !== 0 ? (
          <>
            <TableContainer sx={customTable} component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Description</TableCell>
                    <TableCell>Start Date</TableCell>
                    <TableCell>End Date</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {holidaysList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.description}</TableCell>
                      <TableCell>{item.start_date}</TableCell>
                      <TableCell>{item.end_date}</TableCell>
                      <TableCell sx={tableCellIcons}>
                        <DeleteIcon
                          sx={iconStyle}
                          onClick={() => {
                            setActionId(item.id);
                            setOpenDelete(true);
                          }}
                        />
                        <BorderColorIcon sx={iconStyle} onClick={() => handleUpdateView(item)} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label="Public Holidays Per Page"
              count={holidaysList?.total_rows}
            />
          </>
        ) : (
          <NoData value="Public Holidays" />
        )}
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      </Box>
    </Modal>
  );
};

export default PublicHolidayModal;
