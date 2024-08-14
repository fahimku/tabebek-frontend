import React, { useCallback, useEffect, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid } from '@mui/material';
import i18next, { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetAllPackages, GetServicesOfPackage } from 'src/features/clinical/config/ClinicalApi';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

import {
  TableContainer,
  Table,
  TableHead,
  Chip,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Autocomplete,
  Button,
  Select,
  MenuItem,
  IconButton,
  Paper,
  Typography,
  Checkbox,
  Box,
  FormControlLabel,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';

import SettingsIcon from '@mui/icons-material/Settings';

import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { handleSelectedServicesAndPackages } from 'src/features/clinical/config/ClinicalSlice';
import AddUpdateModel from './AddUpdateModel';
import AddIcon from '@mui/icons-material/Add';
import { accountTableStyle } from 'src/features/accounts/styles';
import MuiDialog from 'src/components/form/MuiDialog';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { position } from 'stylis';
import {
  AppointmentSettings,
  PositionAppointmentSettings,
  ViewAppointmentSettings,
} from '../../appointment-settings/config/ApptSettingApi';
import { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';

const ServiceTypeMain = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [list, setList] = useState([]);
  const [updateData, setUpdateData] = useState(null);

  const [displayData, setDisplayData] = useState([]);
  const [originalOrder, setOriginalOrder] = useState([]);

  const [hitApi, setHitApi] = useState(false);
  const [open, setOpen] = useState(false);
  const [openClmn, setOpenClmn] = useState(false);
  const [clmn, setClmn] = useState(0);

  const fetchList = () => {
    dispatch(
      AppointmentSettings({
        section: 'Service Type',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setDisplayData(data?.data);
          setOriginalOrder(data?.data.map((item) => item.id)); // Save the original order
          setValue('search', '');
          setValue('status', '');
        }
      });
  };
  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleFilter = useCallback(
    (data) => {
      console.log('data', data);
      const newArr = list?.filter((item) => {
        // Check if the status matches
        const isStatus = (data?.status === 'Active') === item.status;

        // Check if the name matches the search query
        const isSearchDesc =
          !data?.search || item['name'].toString().toLowerCase().includes(data.search.toString().toLowerCase());

        return !data?.status ? isSearchDesc : isSearchDesc && isStatus;
      });

      setDisplayData(newArr);
    },
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="status"
          label={t('Status')}
          control={control}
          list={['Active', 'Inactive']}
          getOptionLabel={(option) => option || ''}
          changehandler={(data) => {
            setValue('status', data);
          }}
        />
      </Grid>

      <Grid item xs={12} md={2} textAlign="left">
        <MuiSubmitBtn variant="outlined" marginLeft="0" text={t('filter')} />
      </Grid>
    </Grid>
  );
  //   --------- drag and drop

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('appointmentsSettings'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('appointmentsSettings'));
    obj[val] = !obj[val];
    localStorage.setItem('appointmentsSettings', JSON.stringify(obj));
    setClmn(clmn + 1);
    // if (handleColumn) {
    //   handleColumn();
    // }
  };
  const handleDragEnd = (result) => {
    if (!result.destination) {
      return;
    }

    const reorderedList = Array.from(displayData);
    const [movedItem] = reorderedList.splice(result.source.index, 1);
    reorderedList.splice(result.destination.index, 0, movedItem);
    const newOrder = reorderedList.map((item) => item.id);

    // Check if the order has changed
    if (JSON.stringify(newOrder) !== JSON.stringify(originalOrder)) {
      setDisplayData(reorderedList);
      setOriginalOrder(newOrder);
      setHitApi(true);
    }
  };
  useEffect(() => {
    if (hitApi) {
      dispatch(
        PositionAppointmentSettings({
          positions: displayData.map((v, index) => {
            return { id: v.id, positions: index };
          }),
        })
      );
      setHitApi(false); // Reset the flag after the API call
    }
  }, [hitApi]);

  if (!localStorage.getItem('appointmentsSettings')) {
    localStorage.setItem(
      'appointmentsSettings',
      JSON.stringify({
        name: true,
        color: true,
        status: true,
      })
    );
  }
  const handleEdit = (id) => {
    setOpen(true);
    dispatch(ViewAppointmentSettings(id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUpdateData(data.data);
        }
      });
  };
  return (
    <>
      <Box>
        <TitleWrapper>
          <HeadTitle>{t('Service Type')}</HeadTitle>
          <Wrapper>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => {
                setOpen(true);
              }}
            />
          </Wrapper>
        </TitleWrapper>
      </Box>
      {filters}
      {clmn !== -1 && (
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>No</TableCell>
                  {isShowColumn('name') && <TableCell style={{ width: '20rem', padding: '0' }}>Name</TableCell>}
                  {isShowColumn('color') && <TableCell style={{ width: '6.25rem', padding: '0' }}>Color</TableCell>}
                  {isShowColumn('status') && <TableCell style={{ width: '8.75rem', padding: '0' }}>Status</TableCell>}

                  <TableCell align="center" width={20}>
                    <IconButton
                      onClick={() => {
                        setOpenClmn(!openClmn);
                      }}
                    >
                      <SettingsIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              </TableHead>

              <DragDropContext onDragEnd={handleDragEnd}>
                <Droppable droppableId="rows">
                  {(provided) => (
                    <TableBody ref={provided.innerRef} {...provided.droppableProps}>
                      {displayData.length > 0 ? (
                        <>
                          {displayData &&
                            displayData.length > 0 &&
                            displayData.map((row, index) => (
                              <Draggable key={index} draggableId={index.toString()} index={index}>
                                {(provided) => (
                                  <TableRow
                                    key={index}
                                    hover
                                    ref={provided.innerRef}
                                    {...provided.draggableProps}
                                    {...provided.dragHandleProps}
                                  >
                                    <TableCell
                                      style={{
                                        border: '0.0625rem solid rgb(231, 231, 231)',
                                        padding: '0',
                                      }}
                                      width={80}
                                      sx={{ fontWeight: 'bold' }}
                                      align="center"
                                    >
                                      <Box
                                        sx={{
                                          display: 'flex',
                                          height: '3rem',
                                          width: '100%',
                                          justifyContent: 'space-around ',
                                          alignItems: 'center',
                                        }}
                                      >
                                        <IconButton
                                          sx={{
                                            height: '100%',
                                            p: '0',
                                            '&:hover': {
                                              background: 'none',
                                              color: '#000 !important',
                                            },
                                          }}
                                        >
                                          <DragIndicatorIcon fontSize="small" />
                                        </IconButton>
                                        <Box sx={{ mr: '.25rem' }}>{index + 1}</Box>
                                      </Box>
                                    </TableCell>
                                    {isShowColumn('name') && (
                                      <TableCell
                                        style={{
                                          width: '20rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        <Box className="styledLink" onClick={() => handleEdit(row?.id)}>
                                          {row.name}
                                        </Box>
                                      </TableCell>
                                    )}
                                    {isShowColumn('color') && (
                                      <TableCell
                                        style={{
                                          width: '12.5rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        <Box
                                          sx={{
                                            width: '0.75rem',
                                            height: '0.75rem',
                                            borderRadius: '0.125rem',
                                            bgcolor: row.colour,
                                          }}
                                        ></Box>
                                      </TableCell>
                                    )}
                                    {isShowColumn('status') && (
                                      <TableCell
                                        style={{
                                          width: '12.5rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        {row.status ? 'Yes' : 'No'}
                                      </TableCell>
                                    )}

                                    <TableCell
                                      align="center"
                                      style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                      width={20}
                                    >
                                      <IconButton onClick={() => handleEdit(row?.id)}>
                                        <EditIcon fontSize="small" />
                                      </IconButton>
                                    </TableCell>
                                    {/* Render your table cells as before */}
                                  </TableRow>
                                )}
                              </Draggable>
                            ))}
                          {provided.placeholder}
                        </>
                      ) : (
                        <TableRow>
                          {' '}
                          <TableCell colSpan={5}>
                            <Typography sx={{ textAlign: 'center' }}> There are no record to display </Typography>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  )}
                </Droppable>
              </DragDropContext>
            </Table>
          </TableContainer>
        </Paper>
      )}
      {open && <AddUpdateModel {...{ open, setOpen, updateData, setUpdateData, fetchList }} />}
      {openClmn && (
        <MuiDialog
          open={openClmn}
          title="Manage Table Columns"
          close={() => {
            setOpenClmn(!openClmn);
          }}
          size="xs"
        >
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography>Name</Typography>
            <Checkbox
              disabled
              checked={isShowColumn('name')}
              onChange={() => {
                hideShowTableColumns('name');
              }}
            />
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography>Color</Typography>
            <Checkbox
              checked={isShowColumn('color')}
              onChange={() => {
                hideShowTableColumns('color');
              }}
            />
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography>Status</Typography>
            <Checkbox
              checked={isShowColumn('status')}
              onChange={() => {
                hideShowTableColumns('status');
              }}
            />
          </Box>
        </MuiDialog>
      )}
    </>
  );
};

export default ServiceTypeMain;
