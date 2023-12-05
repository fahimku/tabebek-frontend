import { Grid, TableCell, TableRow } from '@mui/material';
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
import { GetUserIncentives, UpdateUserIncentives } from '../../config/UsersApi';
import { useParams } from 'react-router-dom';

const UserIncentiveModal = ({ isEdit, setIsEdit, selectedItem }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      incentive_name: '',
    },
  });
  const { singleUserData } = useSelector((state) => state.UsersSlice);

  const [planList, setPlanList] = useState([
    {
      minPercent: '',
      maxPercent: '',
      incentiveAmount: '',
    },
  ]);

  useEffect(() => {
    setValue('incentive_name', selectedItem?.incentive_name);
    setValue('speciality_name', selectedItem?.speciality_name);
    selectedItem?.incentive_plan?.forEach((item, index) => {
      setValue(`description${index}`, item?.description);
      setValue(`minPercent${index}`, item?.minimum_percentage);
      setValue(`maxPercent${index}`, item?.maximum_percentage);
      setValue(`incentiveAmount${index}`, item?.incentive_amount);
    });
    setPlanList(selectedItem?.incentive_plan);
  }, []);

  const handleAddMore = () => {
    let lastIndex = planList.length - 1;
    let lastDesc = watch(`description${lastIndex}`);
    let lastMin = watch(`description${lastIndex}`);
    let lastMax = watch(`description${lastIndex}`);
    let lastAmt = watch(`description${lastIndex}`);
    if (lastDesc !== '' && lastMin !== '' && lastMax !== '' && lastAmt !== '') {
      setPlanList([
        ...planList,
        {
          minPercent: '',
          maxPercent: '',
          incentiveAmount: '',
        },
      ]);
    } else {
      toast.warn('please fill first previous one.');
    }
  };

  const handleMinPercentage = (index, newValue) => {
    // setValue(`maxPercent${index}`, 100);
    if (newValue <= 100) {
      if (newValue < watch(`maxPercent${index}`)) {
        setValue(`minPercent${index}`, newValue);
      } else {
        toast.warn('Please add less than max percentage.');
      }
    } else {
      toast.warn('plase add less than 100.');
    }
  };

  const handleMaxPercentage = (index, newValue) => {
    if (newValue <= 100) {
      if (newValue > watch(`minPercent${index}`) || newValue?.length === 1) {
        setValue(`maxPercent${index}`, newValue);
      } else {
        toast.warn('Please add greater than min percentage.');
      }
    } else {
      toast.warn('plase add less than 100.');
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

  const handleAddUpdateIncentive = () => {
    let arr = [];
    planList?.forEach((_, index) => {
      arr.push({
        description: watch(`description${index}`),
        minimum_percentage: watch(`minPercent${index}`),
        maximum_percentage: watch(`maxPercent${index}`),
        incentive_amount: watch(`incentiveAmount${index}`),
      });
    });

    const body = {
      user_id: id || singleUserData?.id,
      incentive_plan_id: selectedItem?.id,
      incentive_plan: arr,
    };
    dispatch(UpdateUserIncentives(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          reset();
          setIsEdit(false);
          dispatch(GetUserIncentives(id));
        }
      });
  };

  return (
    <>
      <MuiDialog open={isEdit} close={() => setIsEdit(false)} title={t('update incentive')} size="md">
        <Grid
          container
          spacing={2}
          component="form"
          noValidate
          marginTop={0}
          onSubmit={handleSubmit((data) => handleAddUpdateIncentive(data))}
        >
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="incentive_name"
              label={t('Incentive Name')}
              disabled={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="speciality_name"
              label={t('speciality name')}
              disabled={true}
              control={control}
              rules={{
                required: false,
              }}
            />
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
                      disabled={watch(`maxPercent${index}`) ? false : true}
                      changehandler={(newValue) => handleMinPercentage(index, newValue)}
                      control={control}
                      rules={{
                        required: true,
                        pattern: {
                          value: watch(`minPercent${index}`) > 100,
                          message: t('Please add less than 100'),
                        },
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <MuiTextField
                      name={`maxPercent${index}`}
                      label=""
                      type="number"
                      changehandler={(newValue) => handleMaxPercentage(index, newValue)}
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
                    <MuiIcon
                      statusImage={
                        <DeleteIcon
                          sx={{
                            display: index === 0 ? 'none' : 'inline-block',
                          }}
                          onClick={() => handleDeleteItem(index)}
                        />
                      }
                    />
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
            <MuiSubmitBtn type="submit" text="update" variant="contained" marginLeft="0" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default UserIncentiveModal;

const tableHead = ['Sr.', 'description', 'min Percent', 'max Percent', 'incentive Amount', 'Action'];
