import { ArrowBack, ArrowForward } from "@mui/icons-material";
import { Autocomplete, Grid, TextField, Typography } from "@mui/material";
import { t } from "i18next";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import MuiDatePicker from "src/components/form/MuiDatePicker";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";
import { handleSOFilters, handleSOReset } from "src/features/billing-new/service-orders/config/ServiceOrderSlice";
import { GetDoctorsBUApi } from "src/features/reports/config/ReportsApi";
import i18n from "src/i18n/i18n";
import { backIconStyle, HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle";


const AddUpdateCredienticalSettings = ({ setShow }) => {
    const dispatch = useDispatch();
    const { soFilterObj } = useSelector((state) => state.ServiceOrderSlice);
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

    const { control , handleSubmit, reset, setValue } = useForm({
        defaultValues: {
            staff_id: '',
            password: '',
            expired_date:''
        }
    })

    const [doctors, setDoctors] = useState([]);

    const handleDocOpen = () => {
        if (doctors?.length === 0 && buID) {
            dispatch(GetDoctorsBUApi(buID))
                .unwrap()
                .then(({ data }) => {
                    setDoctors(data?.data || []);
                });
        }
    };

    const handleDoctorChange = (newValue) => {
        dispatch(
            handleSOFilters({
                check: 'changeValue',
                name: 'staff_id',
                value: newValue,
            })
        );
        setValue("staff_id", soFilterObj.staff_id || "")
    };
    const handleCredientialSettinges = (data) => {
        console.log(data);
        reset();
    }
    const handleRefresh = () => {
        dispatch(handleSOReset())
        reset();
        setShow(false);
    }
  return (
      <Grid
          container
          component={"form"}
          noValidate
          onSubmit={handleSubmit((data) => handleCredientialSettinges(data))}
          spacing={2}
          columnSpacing={{ xl: 3, lg: 2, md: 1, xs: 0 }}
      >
          <Grid item xs={12}>
              <TitleWrapper>
                  <HeadTitle>
                      <Typography component="span" sx={backIconStyle} onClick={handleRefresh}>
                          {i18n.dir() === 'ltr' ? <ArrowBack /> : <ArrowForward />}
                      </Typography>
                      Add New 
                  </HeadTitle>
              </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={6}>
              <Autocomplete
                  name="staff_id"
                  size="small"
                  fullWidth
                  // sx={insuranceStyle}
                  options={doctors}
                  getOptionLabel={(option) => option?.name || ''}
                  value={soFilterObj?.staff_id}
                  onChange={(e, newValue) => handleDoctorChange(newValue)}
                  onOpen={() => handleDocOpen()}
                  renderInput={(params) => (
                      <TextField focused {...params} required label={t('practitioner')} placeholder={t('choose')} />
                  )}
                  control={control}
                  rules={{
                      required:true
                  }}
                //   onKeyDown={handleKeyPress}
              />
          </Grid>
          <Grid item md={6} xs={12}>
              <MuiTextField
                  label={t("password")}
                  placeholder={t("password")}
                  name="password"
                  type="password"
                  control={control}
                  rules={{
                      required:true
                  }}
              />
          </Grid>
          <Grid item md={6} xs={12}>
              <MuiDatePicker
                  name="expired_date"
                  label={t('Expiry Date')}
                  inputFormat="dd-MM-yyyy"
                  control={control}
                  rules={{
                      required: true,
                  }}
              />
          </Grid>
          <Grid item md={6} xs={false} />
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn variant="contained" text={t('Save')} />
        </Grid>
    </Grid>
  )
}

export default AddUpdateCredienticalSettings