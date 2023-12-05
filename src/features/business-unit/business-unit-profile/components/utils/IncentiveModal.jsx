import { Grid, IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiIcon from 'src/components/ui/MuiIcon';
import { toast } from 'react-toastify';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch, useSelector } from 'react-redux';
import MultiSpecialiyField from './MultiSpecialiyField';
import MultiDoctorField from './MultiDoctorField';
import { handleSpecialityDoctorList } from '../../config/BusinessUnitSlice';
import AddIcon from '@mui/icons-material/Add';
import { CreateIncentive, GetSpecialityAndUsers, UpdateIncentive } from '../../config/BusinessUnitApi';

const IncentiveModal = ({ isEdit, setIsEdit, actionId }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      incentive_name: '',
    },
  });
  const { singleViewIncentiveObj, specialityAndUsersList } = useSelector((state) => state.BusinessUnitProfileSlice);

  const [isOpen, setIsOpen] = useState(false);
  const [check, setCheck] = useState(false);
  const [isDisable, setIsDisable] = useState(true);
  const [speciality, setSpeciality] = useState([]);
  const [doctor, setDoctor] = useState([]);
  const [planList, setPlanList] = useState([]);

  useEffect(() => {
    if (isEdit) {
      setValue('incentive_name', singleViewIncentiveObj?.incentive_name);
      singleViewIncentiveObj?.incentive_plan?.map((item, index) => {
        setValue(`description${index}`, item?.description);
        setValue(`minPercent${index}`, item?.minimum_percentage);
        setValue(`maxPercent${index}`, item?.maximum_percentage);
        setValue(`incentiveAmount${index}`, item?.incentive_amount);
      });
      setPlanList(singleViewIncentiveObj?.incentive_plan);
      const spArr = singleViewIncentiveObj?.speciality_id?.split(',');
      const parArr = singleViewIncentiveObj?.practitioner_id?.split(',');
      // console.log(parArr);
      let selectedSpecialitiesList = [];
      let docArr = [];

      dispatch(GetSpecialityAndUsers())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const newone = data?.data?.map((item) => {
              var item2 = spArr.find((inner) => Number(inner) === Number(item?.id));
              if (item2) {
                const copyobj = { ...item };
                copyobj.status = false;
                selectedSpecialitiesList.push(copyobj);
                item?.doctorInfo?.forEach((docItem) => {
                  var item3 = parArr.find((inner) => Number(inner) === Number(docItem?.id));
                  if (item3) {
                    docArr?.push(docItem);
                  }
                });
              }
              return item2 ? { ...item, status: false } : item;
            });
            // console.log({ newone, selectedSpecialitiesList, docArr });
            dispatch(
              handleSpecialityDoctorList({
                type: 'doc',
                selectedList: selectedSpecialitiesList,
              })
            );
            dispatch(
              handleSpecialityDoctorList({
                type: 'checkbox',
                newList: newone,
              })
            );

            setSpeciality(selectedSpecialitiesList);
            setDoctor(docArr);
          }
        });
    }
  }, [isEdit]);

  const handleAddMore = () => {
    let lastIndex = planList.length - 1;
    let lastDesc = watch(`description${lastIndex}`);
    let lastMin = watch(`minPercent${lastIndex}`);
    let lastMax = watch(`maxPercent${lastIndex}`);
    let lastAmt = watch(`incentiveAmount${lastIndex}`);
    if (lastDesc !== '' && lastMin !== '' && lastMax !== '' && lastAmt !== '') {
      setPlanList([
        ...planList,
        {
          minPercent: '',
          maxPercent: '',
          incentiveAmount: '',
        },
      ]);
      /*  if (planList?.length !== 1) {
        const isvalid = planList?.map((item, index) => {
          let prevMin = watch(`minPercent${index}`);
          let prevMax = watch(`maxPercent${index}`);
          for (var i = 0; i < planList?.length; i++) {
            let newMin = watch(`minPercent${i}`);
            let newMax = watch(`maxPercent${i}`);
            console.log({ newMin, prevMin, newMax, prevMax });
            if (newMin < prevMin && newMax < prevMax) {
              // return true;
              // setPlanList([
              //   ...planList,
              //   {
              //     minPercent: '',
              //     maxPercent: '',
              //     incentiveAmount: '',
              //   },
              // ]);
            } else if (newMin > prevMin && newMax > prevMax) {
              // return true;
              // setPlanList([
              //   ...planList,
              //   {
              //     minPercent: '',
              //     maxPercent: '',
              //     incentiveAmount: '',
              //   },
              // ]);
            } else if (newMin === prevMin && newMax === prevMax) {
              // return true;
              // setPlanList([
              //   ...planList,
              //   {
              //     minPercent: '',
              //     maxPercent: '',
              //     incentiveAmount: '',
              //   },
              // ]);
            } else {
              return index;
              // toast.warn("please correct previous one's first");
            }
          }
        });
        console.log(isvalid);
      } else {
        setPlanList([
          ...planList,
          {
            minPercent: '',
            maxPercent: '',
            incentiveAmount: '',
          },
        ]);
      }*/
    } else {
      toast.warn('please fill first previous one.');
    }
  };

  const handleMinPercentage = (index, newValue) => {
    // if (newValue <= 100) {
    setValue(`minPercent${index}`, newValue);
    // }
  };

  const handleMinBlur = (index, newValue) => {
    if (Number(newValue) <= watch(`maxPercent${index}`)) {
      setValue(`minPercent${index}`, newValue);
      setIsDisable(true);
    } else {
      setValue(`minPercent${index}`, 0);
      setIsDisable(false);
      toast.warn('Please add less than or equal-to max percentage.');
    }
  };

  const handleMaxPercentage = (index, newValue) => {
    // if (newValue <= 100) {
    setValue(`maxPercent${index}`, newValue);
    // }
  };

  const handleMaxBlur = (index, newValue) => {
    if (Number(newValue) >= watch(`minPercent${index}`)) {
      setValue(`maxPercent${index}`, newValue);
      setIsDisable(true);
    } else {
      setValue(`maxPercent${index}`, 0);
      setIsDisable(false);
      toast.warn('Please add less than or equal-to min percentage.');
    }
  };

  const handleDeleteItem = (selectedIndex) => {
    setValue(`description${selectedIndex}`, '');
    setValue(`minPercent${selectedIndex}`, '');
    setValue(`maxPercent${selectedIndex}`, '');
    setValue(`incentiveAmount${selectedIndex}`, '');
    let newArr = planList.filter((_, index) => index !== selectedIndex);
    setPlanList(newArr);
  };

  const handleSpecialiy = (newValue) => {
    setSpeciality(newValue);
    dispatch(
      handleSpecialityDoctorList({
        type: 'doc',
        selectedList: newValue,
      })
    );
    let newDocArr = [];
    newValue?.forEach((item) => {
      item?.doctorInfo?.forEach((docItem, index) => {
        if (doctor[index]?.id === docItem?.id) {
          newDocArr.push(docItem);
        }
      });
    });
    const uniqueArr = [];
    const unique = newDocArr.filter((element) => {
      const isDuplicate = uniqueArr.includes(element.id);

      if (!isDuplicate) {
        uniqueArr.push(element.id);

        return true;
      }

      return false;
    });

    setDoctor(unique);
  };

  const handleDoctor = (newValue) => {
    setDoctor(newValue);
  };

  const handleAddUpdateIncentive = (data) => {
    if (speciality?.length !== 0 && doctor?.length !== 0) {
      setCheck(false);
      let arr1 = [];
      let arr2 = [];
      let arr3 = [];
      speciality?.forEach((item) => {
        arr1.push(item?.id);
      });
      doctor?.forEach((item) => {
        arr2.push(item?.id);
      });
      planList?.forEach((_, index) => {
        arr3.push({
          description: watch(`description${index}`),
          minimum_percentage: watch(`minPercent${index}`),
          maximum_percentage: watch(`maxPercent${index}`),
          incentive_amount: watch(`incentiveAmount${index}`),
        });
      });

      const body = {
        id: actionId,
        obj: {
          speciality_id: arr1.join(','),
          practitioner_id: arr2.join(','),
          incentive_name: data?.incentive_name,
          incentive_plan: arr3,
        },
      };
      if (isDisable) {
        if (isEdit) {
          dispatch(UpdateIncentive(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                reset();
                setDoctor([]);
                setSpeciality([]);
                setIsEdit(false);
                setIsOpen(false);
                setPlanList([]);
                dispatch(
                  GetIncentives({
                    start_point: 0,
                    limit: 10,
                  })
                );
              }
            });
        } else {
          dispatch(CreateIncentive(body.obj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                reset();
                setDoctor([]);
                setSpeciality([]);
                setIsEdit(false);
                setIsOpen(false);
                setPlanList([]);
                dispatch(
                  GetIncentives({
                    start_point: 0,
                    limit: 10,
                  })
                );
              }
            });
        }
      }
    } else {
      setCheck(true);
    }
  };

  return (
    <>
      <MuiSubmitBtn
        text="new"
        type="button"
        variant="contained"
        width="5rem"
        height="2rem"
        textSize="16px"
        startIcon={<AddIcon />}
        onClick={() => {
          reset();
          setDoctor([]);
          setSpeciality([]);
          setIsEdit(false);
          setIsOpen(true);
          setPlanList([
            {
              minPercent: '',
              maxPercent: '',
              incentiveAmount: '',
            },
          ]);
          dispatch(GetSpecialityAndUsers());
        }}
      />
      <MuiDialog
        open={isOpen || isEdit}
        close={() => {
          setIsOpen(false);
          setIsEdit(false);
        }}
        title={t(`${isEdit ? 'update' : 'add'} incentive`)}
        size="md"
      >
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          marginTop
          onSubmit={handleSubmit((data) => handleAddUpdateIncentive(data))}
          // onReset={() => reset()}
        >
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="incentive_name"
              label={t('Incentive Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MultiSpecialiyField
              check={check}
              specialityAndUsersList={specialityAndUsersList}
              speciality={speciality}
              handleSpecialiy={handleSpecialiy}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MultiDoctorField check={check} doctor={doctor} handleDoctor={handleDoctor} />
          </Grid>
          <Grid item xs={12}>
            <MuiTable headlist={tableHead}>
              {planList?.map((_, index) => (
                <TableRow key={index + 1}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <MuiTextField
                      name={`description${index}`}
                      label=""
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <MuiTextField
                      name={`minPercent${index}`}
                      label=""
                      type="number"
                      // disabled={watch(`maxPercent${index}`) ? false : true}
                      changehandler={(newValue) => handleMinPercentage(index, newValue)}
                      handleBlur={(newValue) => handleMinBlur(index, newValue)}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <MuiTextField
                      name={`maxPercent${index}`}
                      label=""
                      type="number"
                      changehandler={(newValue) => handleMaxPercentage(index, newValue)}
                      handleBlur={(newValue) => handleMaxBlur(index, newValue)}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <MuiTextField
                      name={`incentiveAmount${index}`}
                      label=""
                      type="number"
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton onClick={() => handleDeleteItem(index)}>
                      <DeleteIcon display={index === 0 ? 'none' : 'inline-block'} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
          </Grid>
          <Grid item xs={12}>
            <MuiSubmitBtn
              type="button"
              text="add more"
              width="6rem"
              height="2rem"
              marginLeft="0"
              onClick={() => handleAddMore()}
            />
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn type="submit" text={isEdit ? 'update' : 'add'} variant="contained" marginLeft="0" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default IncentiveModal;

const tableHead = ['Sr.', 'description', 'min Percent', 'max Percent', 'incentive Amount', 'Action'];
