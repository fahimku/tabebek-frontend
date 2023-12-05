import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Grid, Typography } from '@mui/material';
import React from 'react';
import { t } from 'i18next';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import JournalEntryTable from './JournalEntryTable';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import JournalEntryActivityLogs from './JournalEntryActivityLogs';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddJournal,
  ApproveJournal,
  GetDimantionBySearch,
  GetPartyBySearch,
  GetSingleJournal,
  UpdateJournal,
} from '../../config/JournalApi';
import { toast } from 'react-toastify';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { handleJournal, handleStatus } from '../../config/JournalSlice';
import { useRef, useState } from 'react';
import SummarySection from './SummarySection';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { moveForwardStyle } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { getDateFormate, getToday } from 'src/constants/helper';
function JournalEntryAddEdit() {
  const ref = useRef();
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useDispatch();

  const { userData } = useSelector((state) => state.AuthSlice);
  const { journalItems, totalCredit, totalDebit, changeStatus } = useSelector((state) => state.JournalSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  // const { draft_invoice, approve_invoice } = roleHasPermissionList;

  const { handleSubmit, Controller, control, reset, setValue, watch } = useForm({
    defaultValues: {
      reference_number: '',
      journal_number: '',
      remark: '',
      create_date: getToday(),
      posting_date: getToday(),
    },
  });

  const [comments, setComments] = useState('');
  useEffect(() => {
    dispatch(handleStatus(true));
    if (id) {
      if (ref.current) return;
      ref.current = true;

      dispatch(GetSingleJournal({ id: id }))
        .unwrap()
        .then(({ data }) => {
          let datas = data?.data;
          setValue('reference_number', datas.reference_number);
          setValue('journal_number', datas.draft_number);
          setValue('remark', datas.remark);
          setValue('create_date', datas.create_date);
          setValue('business_unit_id', datas.business_unit_information);
          datas.items.forEach((item, index) => {
            if (item.party_type) {
              dispatch(GetPartyBySearch({ party: item.party_type }))
                .unwrap()
                .then(({ data }) => {
                  dispatch(
                    handleJournal({
                      item: {
                        index: index,
                        party_list: data?.data,
                      },
                      check: 'party_list',
                    })
                  );
                });
            }
            if (item.dimension_type) {
              dispatch(GetDimantionBySearch({ party: item.dimension_type, search: datas.business_unit_id }))
                .unwrap()
                .then(({ data }) => {
                  dispatch(
                    handleJournal({
                      item: {
                        index: index,
                        dimensionList: data?.data,
                      },
                      check: 'dimensionList',
                    })
                  );
                });
            }
          });
        });
    }
  }, []);
  const onFinish = async (data) => {
    if (!data.posting_date || !data.reference_number) {
      toast.warning('Posting Date and Reference Number are required.');
      return;
    }

    if (totalDebit !== totalCredit) {
      toast.warning('Debit and credit totals must match.');
      return;
    }
    if (totalDebit === 0 && totalCredit === 0) {
      toast.warning('Debit and credit zero');
      return;
    }

    const validItems = [];
    for (let index = 0; index < journalItems.length; index++) {
      const item = journalItems[index];
      const errors = {};

      if (!item.account_id) {
        errors.account_id = 'Account is required.';
      }
      if (item.debit === null || isNaN(item.debit) || item.debit < 0) {
        errors.debit = 'Invalid debit amount.';
      }
      if (item.credit === null || isNaN(item.credit) || item.credit < 0) {
        errors.credit = 'Invalid credit amount.';
      }

      if (Object.keys(errors).length > 0) {
        toast.warning(`Validation errors for item ${index}: ${Object.values(errors).join(', ')}`);
        // console.error(`Validation errors for item ${index}:`, errors);
        return;
      }
      console.log();
      validItems.push({
        account_id: typeof item.account_id === 'object' ? item.account_id?.id : item.account_id || '',
        debit: parseFloat(item.debit),
        credit: parseFloat(item.credit),
        description: item.description,
        party_type: item.party_type,
        party_id: typeof item.party_id === 'object' ? item.party_id?.id || null : item.party_id || null,
        cost_center_id: item.cost_center_id?.id || '',
        dimension_type: item.dimension_type,
        dimension_id: typeof item.dimension_id === 'object' ? item.dimension_id?.id || null : item.dimension_id || null,
      });
    }

    if (validItems.length === 0) {
      toast.warning('No valid items to save.');
      return;
    }

    const body = {
      id: id,
      obj: {
        business_unit_id: data.business_unit_id?.id,
        // posting_date: data.posting_date,
        // create_date: getDateFormate(watch('create_date')) || getToday(getToday()),
        posting_date: getDateFormate(watch('posting_date')) || getToday(getToday()),
        reference_number: data.reference_number,
        remark: data.remark,
        debit: totalDebit,
        credit: totalCredit,
        difference: 0,
        comment: comments,
        items: validItems,
        activity_log: [],
      },
    };
    if (id) {
      dispatch(UpdateJournal(body))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            toast.success(data.message);
            window.history.back();
          }
        });
    } else {
      dispatch(AddJournal(body.obj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            toast.success(data.message);
            window.history.back();
          }
        });
    }
  };

  const handleApprove = () => {
    const body = {
      journal_entry_id: [Number(id)],
    };
    dispatch(ApproveJournal(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/journal');
          dispatch(handleStatus(false));
        }
      });
  };

  const BuHandleChange = (newValue) => {
    dispatch(handleStatus(true));
    dispatch(
      handleJournal({
        item: '',
        check: 'business_unit',
      })
    );
  };
  return (
    <>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/accounts/journal-entry" />
          <HeadTitle>{t('Journal Entry')}</HeadTitle>
        </TitleWrapper>
      </Box>

      <Box sx={boxWrapper}>
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => onFinish(data))}
        >
          <Grid item xs={12} md={4}>
            <MuiDatePicker
              name="create_date"
              label={t('Date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
              handleChange={() => {
                dispatch(handleStatus(true));
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="business_unit_id"
              placeholder={t('Business Unit')}
              control={control}
              list={logedinBusinessunitList}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(newValue) => BuHandleChange(newValue)}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="reference_number"
              label={t('Reference Number')}
              isRequired={true}
              control={control}
              changehandler={() => {
                dispatch(handleStatus(true));
              }}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="journal_number"
              label={t('Journal Number')}
              isRequired={true}
              control={control}
              changehandler={() => {
                dispatch(handleStatus(true));
              }}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="remark"
              label={t('Remark')}
              isRequired={false}
              control={control}
              changehandler={() => {
                dispatch(handleStatus(true));
              }}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <JournalEntryTable />
          </Grid>
          <SummarySection />

          {/* <Grid
            item
            xs={12}
            sx={{
              margin: { xs: '15px 0', xxl: '20px 0', xxxl: '30px 0' },
              textAlign: 'right',
            }}
          >
            <MuiSubmitBtn
              type="button"
              width="5.5rem"
              height="2.2rem"
              text="Cancel"
              onClick={() => {
                window.history.back();
              }}
            />
            <MuiSubmitBtn
              type="submit"
              width="5.5rem"
              height="2.2rem"
              //  text={mode === 'Edit' ? 'Update' : 'Add'}
              text="Submit"
            />
          </Grid> */}
          <Grid item xs={12} align="right">
            {!changeStatus ? (
              <Button
                variant="contained"
                type="button"
                id="move_forward"
                size="medium"
                sx={moveForwardStyle}
                onClick={() => {
                  handleApprove();
                }}
              >
                save as Approve
              </Button>
            ) : (
              changeStatus && (
                <Button
                  variant="contained"
                  type="submit"
                  id="move_forward"
                  size="medium"
                  sx={moveForwardStyle}
                  onClick={() => {
                    // handleInvoiceUpdate();
                    // handleUpdate();
                  }}
                >
                  save as Draft
                </Button>
              )
            )}
          </Grid>
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="receiptComment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  changehandler={(newValue) => {
                    // handleChangeToDraftStatus();
                    // setValue('comments', newValue);
                    dispatch(handleStatus(true));
                    setComments(newValue);
                  }}
                />
                <JournalEntryActivityLogs />
              </AccordionDetails>
            </Accordion>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default JournalEntryAddEdit;
