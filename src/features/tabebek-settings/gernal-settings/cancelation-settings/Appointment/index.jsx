import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  IconButton,
  Paper,
  Typography,
  Checkbox,
  Box,
} from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import AddUpdateModel from './AddUpdateModel';
import AddIcon from '@mui/icons-material/Add';
import { accountTableStyle } from 'src/features/accounts/styles';
import MuiDialog from 'src/components/form/MuiDialog';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';

import { ChangeCancelationPosition, GetCancelationSetting } from '../../config/GeneralSettingsApi';
import TableAction from './TableAction';
import { t } from 'i18next';

const AppointmentCancelationSettingsMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);

  const [updateData, setUpdateData] = useState(null);

  const [displayData, setDisplayData] = useState([]);
  const [originalOrder, setOriginalOrder] = useState([]);
  const [hitApi, setHitApi] = useState(false);
  const [open, setOpen] = useState(false);
  const [openClmn, setOpenClmn] = useState(false);
  const [clmn, setClmn] = useState(0);

  const fetchList = () => {
    dispatch(GetCancelationSetting('Appointment'))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setDisplayData(data?.data);
        }
      });
  };
  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('apptCancelationSettings'));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('apptCancelationSettings'));
    obj[val] = !obj[val];
    localStorage.setItem('apptCancelationSettings', JSON.stringify(obj));
    setClmn(clmn + 1);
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
        ChangeCancelationPosition({
          positions: displayData.map((v, index) => {
            return { id: v.id, positions: index };
          }),
        })
      );
      setHitApi(false); // Reset the flag after the API call
    }
  }, [hitApi]);

  if (!localStorage.getItem('apptCancelationSettings')) {
    localStorage.setItem(
      'apptCancelationSettings',
      JSON.stringify({
        title: true,
        businessUnit: true,
      })
    );
  }
  const handleEdit = (data) => {
    setUpdateData(data);
    setOpen(true);
  };
  return (
    <>
      <Box>
        <TitleWrapper>
          <HeadTitle>{t('appointments')}</HeadTitle>
          <Wrapper>
            <MuiSubmitBtn
              text={t('new')}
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

      {clmn !== -1 && (
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t('No')}</TableCell>
                  {isShowColumn('title') && <TableCell style={{ width: '20rem', padding: '0' }}>{t('title')}</TableCell>}
                  {isShowColumn('businessUnit') && (
                    <TableCell style={{ width: '20rem', padding: '0' }}>{t('business_unit')}</TableCell>
                  )}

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
                                    {isShowColumn('title') && (
                                      <TableCell
                                        style={{
                                          width: '20rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        <Box className="styledLink" onClick={() => handleEdit(row)}>
                                          {row.title}
                                        </Box>
                                      </TableCell>
                                    )}
                                    {isShowColumn('businessUnit') && (
                                      <TableCell
                                        style={{
                                          width: '20rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        {row?.business_unit_information?.map(({ name }) => ' ' + name).toString()}
                                      </TableCell>
                                    )}

                                    <TableCell
                                      align="center"
                                      style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                      width={20}
                                    >
                                      <TableAction row={row} fetchList={fetchList} handleEdit={handleEdit} />
                                    </TableCell>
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
          title={t('manage_table_cols')}
          close={() => {
            setOpenClmn(!openClmn);
          }}
          size="xs"
        >
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography>{t('title')}</Typography>
            <Checkbox
              disabled
              checked={isShowColumn('title')}
              onChange={() => {
                hideShowTableColumns('title');
              }}
            />
          </Box>
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography>{t('content')}</Typography>
            <Checkbox
              checked={isShowColumn('businessUnit')}
              onChange={() => {
                hideShowTableColumns('businessUnit');
              }}
            />
          </Box>
        </MuiDialog>
      )}
    </>
  );
};

export default AppointmentCancelationSettingsMain;
