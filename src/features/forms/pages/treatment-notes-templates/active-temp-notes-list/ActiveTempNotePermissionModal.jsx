import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, Stack, TextField } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  GetTreatmentNoteBUApi,
  MultiBranchSpDoc,
  TempNotePermission,
  TempNotePermissionView,
} from '../config/TreatmentNotesTemplatesApi';
import { useEffect } from 'react';
import { useRef } from 'react';
import { HeadTitle } from 'src/services/shared/sharedStyle';

const ActiveTempNotePermissionModal = ({ selectedId, open, close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { buNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);

  const [multiSpList, setMultiSpList] = useState([]);
  const [multiDocList, setMultiDocList] = useState([]);

  const [buSelected, setBuSelected] = useState([]);
  const [spSelected, setSpSelected] = useState([]);
  const [docSelected, setDocSelected] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    var docList = [];
    var newSps = [];
    var newDocs = [];
    setLoading(true);
    dispatch(GetTreatmentNoteBUApi(userData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const buList = data?.data;
          dispatch(TempNotePermissionView(selectedId))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const buStr = data?.data?.business_unit_ids?.split(',') || [];
                const spStr = data?.data?.speciality_ids?.split(',') || [];
                const userStr = data?.data?.user_ids?.split(',') || [];
                // console.log({ buStr, spStr, userStr });
                buList?.some((item) => {
                  if (buStr.includes(String(item?.id))) {
                    setBuSelected([...buSelected, item]);
                  }
                });
                dispatch(
                  MultiBranchSpDoc({
                    business_unit_ids: buStr,
                  })
                )
                  .unwrap()
                  .then(({ data }) => {
                    if (data?.success) {
                      setMultiSpList(data?.data);
                      data?.data?.some((item) => {
                        if (spStr.includes(String(item?.speciality_id))) {
                          item?.doctorInfo.map((sItem) => docList.push(sItem));
                          // console.log(item);
                          newSps.push(item);
                          item?.doctorInfo?.some((docItem) => {
                            if (userStr.includes(String(docItem?.id))) {
                              newDocs.push(docItem);
                            }
                          });
                        }
                      });
                      setMultiDocList(docList);
                      setSpSelected(newSps);
                      setDocSelected(newDocs);
                      setLoading(false);
                    }
                  });
              }
            });
        }
      });
  }, []);

  const handleBuChange = (newValue) => {
    setBuSelected(newValue);
    if (newValue?.length !== 0) {
      var idsArr = newValue.map(function (item) {
        return item['id'];
      });
      dispatch(
        MultiBranchSpDoc({
          business_unit_ids: idsArr,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const spData = data?.data;
            setMultiSpList(spData);
            let newSps = [];
            let newDocs = [];

            spSelected?.map((item) => {
              const index = spData?.findIndex((sp) => sp?.speciality_id === item?.speciality_id);
              if (index !== -1) {
                newSps.push(item);
                docSelected?.map((docItem) => {
                  const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
                  if (docIndex !== -1) newDocs.push(docItem);
                });
              }
            });
            setSpSelected(newSps);
            setDocSelected(newDocs);
          }
        });
    } else {
      setSpSelected([]);
      setDocSelected([]);
      setMultiSpList([]);
      setMultiDocList([]);
    }
  };

  const handleSpChange = (newValue) => {
    setSpSelected(newValue);
    if (newValue?.length !== 0) {
      let result = [];
      var newDocs = [];
      newValue?.map((item) => {
        item?.doctorInfo.map((sItem) => result.push(sItem));
        docSelected?.map((docItem) => {
          const docIndex = item?.doctorInfo?.findIndex((d) => d?.id === docItem?.id);
          if (docIndex !== -1) newDocs.push(docItem);
        });
      });
      setMultiDocList(result);
      setDocSelected(newDocs);
    } else {
      setDocSelected([]);
      setMultiDocList([]);
    }
  };

  const handleBuDelete = (selectedId) => {
    handleBuChange(buSelected?.filter((item) => item?.id !== selectedId));
  };

  const handleSpDelete = (selectedId) => {
    handleSpChange(spSelected?.filter((item) => item?.speciality_id !== selectedId));
  };

  const handleDocDelete = (selectedId) => {
    setDocSelected(docSelected?.filter((item) => item?.id !== selectedId));
  };

  const handleSubmitPermission = () => {
    let buIds = buSelected.map((a) => a.id);
    let spIds = spSelected.map((a) => a.speciality_id);
    let docIds = docSelected.map((a) => a.id);
    const body = {
      id: selectedId,
      pObj: {
        business_unit_ids: buIds.toString(),
        speciality_ids: spIds.toString(),
        user_ids: docIds.toString(),
      },
    };
    dispatch(TempNotePermission(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setBuSelected([]);
          setSpSelected([]);
          setDocSelected([]);
          setMultiSpList([]);
          setMultiDocList([]);
          close();
        }
      });
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={t('Treatment Note Permissions 113')} size="lg">
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={4}>
            <Autocomplete
              multiple
              sx={dropDownStyle}
              limitTags={1}
              size="small"
              disableCloseOnSelect
              options={buNotesList}
              value={buSelected}
              onChange={(_, newValue) => handleBuChange(newValue)}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Select Business Unit')} placeholder="Select multiple.." />
              )}
              onOpen={() => {
                if (buNotesList?.length === 0) {
                  dispatch(GetTreatmentNoteBUApi(userData?.id));
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              multiple
              sx={dropDownStyle}
              limitTags={1}
              size="small"
              disableCloseOnSelect
              options={multiSpList}
              value={spSelected}
              onChange={(_, newValue) => handleSpChange(newValue)}
              getOptionLabel={(option) => option?.speciality_name || ''}
              isOptionEqualToValue={(option, value) => option?.speciality_id === value?.speciality_id}
              renderTags={(tagValue, getTagProps) =>
                tagValue
                  ?.slice(0, 2)
                  ?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.speciality_name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel
                    label={option?.speciality_name}
                    control={<Checkbox size="sm" checked={selected} />}
                  />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Select Speciality')} placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Autocomplete
              multiple
              sx={dropDownStyle}
              limitTags={1}
              size="small"
              disableCloseOnSelect
              options={multiDocList}
              value={docSelected}
              onChange={(_, newValue) => setDocSelected(newValue)}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              renderTags={(tagValue, getTagProps) =>
                tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
              }
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => (
                <TextField focused {...params} label={t('Select Practitioner')} placeholder="Select multiple.." />
              )}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <HeadTitle>Selected Business Units:</HeadTitle>
            <Stack direction="row" spacing={1} sx={chipWrapper}>
              {buSelected?.map((item) => (
                <Chip size="small" key={item?.id} label={item?.name} onDelete={() => handleBuDelete(item?.id)} />
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <HeadTitle>Selected Specialities:</HeadTitle>
            <Stack direction="row" spacing={1} sx={chipWrapper}>
              {spSelected?.map((item) => (
                <Chip
                  size="small"
                  key={item?.speciality_id}
                  label={item?.speciality_name}
                  onDelete={() => handleSpDelete(item?.speciality_id)}
                />
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} md={4}>
            <HeadTitle>Selected Practitioners:</HeadTitle>
            <Stack direction="row" spacing={1} sx={chipWrapper}>
              {docSelected?.map((item) => (
                <Chip size="small" key={item?.id} label={item?.name} onDelete={() => handleDocDelete(item?.id)} />
              ))}
            </Stack>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              disabled={buNotesList?.length === 0 || loading}
              text="save"
              onClick={() => handleSubmitPermission()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ActiveTempNotePermissionModal;

const dropDownStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
const chipWrapper = {
  flexWrap: 'wrap',
  marginTop: '5px',
  '.MuiChip-root': {
    marginBottom: '5px',
  },
};
