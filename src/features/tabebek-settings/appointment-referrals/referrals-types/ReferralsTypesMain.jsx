import { Add, DragIndicator, Edit, Settings } from '@mui/icons-material';
import { Box, Checkbox, Grid, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import { useState } from 'react';
import { DragDropContext, Draggable, Droppable } from 'react-beautiful-dnd';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { accountTableStyle } from 'src/features/accounts/styles';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddUpdateModal from './AddUpdateModal';
import { useForm } from 'react-hook-form';

const ReferralsTypesMain = () => {

  const { control, setValue, handleSubmit } = useForm({
    defaultValues: {
      search: "",
      status:""
    }
  })


    const [clmn, setClmn] = useState(0);
    const [displayData, setDisplayData] = useState([]);
    const [originalOrder, setOriginalOrder] = useState([]);
    const [hitApi, setHitApi] = useState(false);
  const [openClmn, setOpenClmn] = useState(false);
  const [open, setOpen] = useState(false);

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
  
  const handleFilters = (data) => {
    console.log(data)
  }

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit((data) => handleFilters(data))}>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
          placeholder={t('Search')}
          control={control}
          rules={{
              required:false
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="status"
          label={t('Status')}
          list={['Internal', 'External']}
          control={control}
          getOptionLabel={(option) => option || ''}
          changehandler={(newValue) => {
            setValue("status", newValue)
          }}
        />
      </Grid>
      <Grid item xs={12} md={2} textAlign={'left'}>
        <MuiSubmitBtn variant="outlined" marginLeft={0} text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box>
        <TitleWrapper>
          <HeadTitle>{t('Referrals Types')}</HeadTitle>
          <Wrapper>
            <MuiSubmitBtn
              text={t('New')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<Add />}
              onClick={() => {
                setOpen(true);
              }}
            />
          </Wrapper>
        </TitleWrapper>
      </Box>
      {filters}
      {open && <AddUpdateModal {...{ open, setOpen }} />}

      {clmn !== -1 && (
        <Paper sx={accountTableStyle}>
          <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>{t('No')}</TableCell>
                  {isShowColumn('name') && <TableCell style={{ padding: '0' }}>{t('name')}</TableCell>}
                  {/* {isShowColumn('color') && (
                    <TableCell style={{ padding: '0' }}>{t('color')}</TableCell>
                  )} */}
                  {isShowColumn('status') && (
                    <TableCell style={{ padding: '0' }}>{t('status')}</TableCell>
                  )}

                  <TableCell align="center" width={20}>
                    <IconButton
                      onClick={() => {
                        setOpenClmn(!openClmn);
                      }}
                    >
                      <Settings />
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
                                          <DragIndicator fontSize="small" />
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
                                        <Box className="styledLink">
                                          {row?.name}
                                        </Box>
                                      </TableCell>
                                    )}
                                    {/* {isShowColumn('Status') && (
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
                                    )} */}
                                    {isShowColumn('status') && (
                                      <TableCell
                                        style={{
                                          width: '12.5rem',
                                          paddingY: '.25em',
                                          paddingX: '1em',
                                          border: '0.0625rem solid rgb(231, 231, 231)',
                                        }}
                                      >
                                        {row.status ? 'Internal' : 'External'}
                                      </TableCell>
                                    )}

                                    <TableCell
                                      align="center"
                                      style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                                      width={20}
                                    >
                                      <IconButton onClick={() => handleEdit(row?.id)}>
                                        <Edit fontSize="small" />
                                      </IconButton>
                                    </TableCell>
                                    {/* Render your table cells as before */}
                                  </TableRow>
                                )}
                              </Draggable>
                            ))}
                          {provided?.placeholder}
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
                    {/* <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                      <Typography>Color</Typography>
                      <Checkbox
                        checked={isShowColumn('color')}
                        onChange={() => {
                          hideShowTableColumns('color');
                        }}
                      />
                    </Box> */}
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

export default ReferralsTypesMain;
