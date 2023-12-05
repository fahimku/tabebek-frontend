import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';

const SplitPaymentModal = ({ showValue, rValue, changMethod, open, close }) => {
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      sp_1: showValue('sp_1'),
      sp_1_amt: showValue('sp_1_amt'),
      sp_2: showValue('sp_2'),
      sp_2_amt: showValue('sp_2_amt'),
    },
  });

  const [check, setCheck] = useState(false);

  useEffect(() => {
    if (!watch('sp_1')) {
      setCheck(true);
    } else {
      setCheck(false);
    }
  }, []);

  const handleValue1 = (newValue) => {
    setCheck(true);
    var x = parseFloat(newValue);
    var y = rValue - parseFloat(watch('sp_2_amt') || 0);
    if (x > 0 && x <= y) setValue('sp_1_amt', x);
    else setValue('sp_1_amt', '');
  };

  const handleValue2 = (newValue) => {
    setCheck(true);
    var x = parseFloat(newValue);
    var y = rValue - parseFloat(watch('sp_1_amt') || 0);
    if (x <= y) setValue('sp_2_amt', x);
    else setValue('sp_2_amt', '');
  };

  const handleAdd = (data) => {
    const totalSplit = parseFloat(data?.sp_1_amt) + parseFloat(data?.sp_2_amt);
    if (rValue !== totalSplit) {
      toast.warn('Sum of split payment should be equal to receipt amount.');
    } else {
      changMethod('sp_1', data?.sp_1);
      changMethod('sp_1_amt', data?.sp_1_amt);
      changMethod('sp_2', data?.sp_2);
      changMethod('sp_2_amt', data?.sp_2_amt);
      close();
    }
  };

  const handleClose = () => {
    changMethod('sp_1', '');
    changMethod('sp_1_amt', '');
    changMethod('sp_2', '');
    changMethod('sp_2_amt', '');
    changMethod('payment_method', '');
    close();
  };

  const handleCross = () => {
    if (!id) {
      changMethod('sp_1', '');
      changMethod('sp_1_amt', '');
      changMethod('sp_2', '');
      changMethod('sp_2_amt', '');
      changMethod('payment_method', '');
    }
    close();
  };

  return (
    <MuiDialog open={open} close={() => handleCross()} title={`Split Payments`} size="sm">
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAdd(data))}
      >
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="sp_1"
            label={t('Split Mode')}
            isRequired={true}
            changeHandler={() => setCheck(true)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {methodsList?.map((item) => (
              <MenuItem value={item} disabled={item === watch('sp_2')}>
                {t(item)}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="sp_1_amt"
            label={t('Enter Paid Amount')}
            type="number"
            isRequired={true}
            changehandler={(newValue) => handleValue1(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiSelect
            name="sp_2"
            label={t('Split Mode')}
            isRequired={true}
            changeHandler={() => setCheck(true)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {methodsList?.map((item) => (
              <MenuItem value={item} disabled={item === watch('sp_1')}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="sp_2_amt"
            label={t('Enter Paid Amount')}
            type="number"
            isRequired={true}
            changehandler={(newValue) => handleValue2(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => handleClose()} />
          <MuiSubmitBtn type="submit" width="5.5rem" height="2.2rem" text={check ? 'save' : 'close'} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default SplitPaymentModal;

const methodsList = ['Cash', 'Visa', 'Master Card', 'Mada', 'Bank Transfer'];
