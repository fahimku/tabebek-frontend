import { Box, Grid, MenuItem } from "@mui/material"
import { t } from "i18next";
import { useEffect } from "react";
import ReactCountryFlag from "react-country-flag";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiSelect from "src/components/form/MuiSelect";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import SearchPatientForFilter from "src/components/ui/SearchPatientForFilter";
import SearchInvoicePatient from "src/features/billing-new/components/SearchInvoicePatient";
import { handleFiltersPatientFiles } from "src/features/reports/config/ReportsSlice";
import { country_list } from "src/services/shared/SharedObjects";

const PatienFilesFilters = ({ setValue, watch, control }) => {
    
    const dispatch = useDispatch();

    const { filtersPatientFiles } = useSelector(state => state.ReportsSlice);
    
    useEffect(() => {
        setValue("patient_id", filtersPatientFiles?.patient_id);
        setValue("nationality", filtersPatientFiles?.nationality);
    },[])

    const handlePatientChange = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "patient_id",
                value: newValue
            })
        )
    };

    const handleGender = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "gender",
                value: newValue
            })
        )
    }

    const handleNationality = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "nationality",
                value: newValue
            })
        )
    }

    const handleStatus = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "status",
                value: newValue
            })
        )
    }

    const handleBillType = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "bill_type",
                value: newValue
            })
        )
    }

    const handleLocation = newValue => {
        dispatch(
            dispatch(
                handleFiltersPatientFiles({
                    check: "CHANGE_VALUE",
                    name: "location",
                    value: newValue
                })
            )
        )
    };
    
    const handleMaritalStatus = newValue => {
        dispatch(
            handleFiltersPatientFiles({
                check: "CHANGE_VALUE",
                name: "marital_status",
                value: newValue
            })
        )
    }

  return (
      <>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <SearchPatientForFilter
                  pObj={filtersPatientFiles?.patient_id}
                  onObjChange={handlePatientChange}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSelect
                  name="gender"
                  label={t("Gender")}
                  value={filtersPatientFiles?.gender}
                  changeHandler={newValue => handleGender(newValue)}
              >
                  <MenuItem value="">Choose</MenuItem>
                  {genderList.map((item) => (
                        <MenuItem value={item}>{item}</MenuItem>
                    ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiAutoComplete
                  name="nationality"
                  label={t('Nationality')}
                  list={country_list}
                  changehandler={(newValue) => handleNationality(newValue)}
                  isOptionEqualToValue={(option, value) => option?.value === value?.value}
                  getOptionLabel={(option) => option.label || ''}
                  renderOption={(props, option) => (
                      <li {...props}>
                          <Box component="span" mr={2}>
                              <ReactCountryFlag countryCode={option.code} svg />
                          </Box>
                          {option.label}
                      </li>
                  )}
                  endIcon={
                      filtersPatientFiles?.nationality?.code && <ReactCountryFlag countryCode={filtersPatientFiles?.nationality?.code || ''} svg />
                  }
                  control={control}
                  rules={{
                      required: false,
                  }}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSelect
                  name="status"
                  label={t("Status")}
                  value={filtersPatientFiles?.status}
                  changeHandler={newValue => handleStatus(newValue)}
              >
                  <MenuItem value="">Choose</MenuItem>
                  {statusList.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSelect
                  name="bill_type"
                  label={t("Bill Type")}
                  value={filtersPatientFiles?.bill_type}
                  changeHandler={newValue => handleBillType(newValue)}
              >
                  <MenuItem value="">Choose</MenuItem>
                  {billList.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSelect
                  name="location"
                  label={t("Location")}
                  value={filtersPatientFiles?.location}
                  changeHandler={newValue => handleLocation(newValue)}
              >
                  <MenuItem value="">Choose</MenuItem>
                  {locationStatus.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSelect
                  name="marital_status"
                  label={t("Marital Status")}
                  value={filtersPatientFiles?.marital_status}
                  changeHandler={newValue => handleMaritalStatus(newValue)}
              >
                  <MenuItem value="">Choose</MenuItem>
                  {maritalStatus.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={6} md={3} lg={2}>
              <MuiSubmitBtn variant="outlined" text="filters" />
          </Grid>
      </>
  )
}

export default PatienFilesFilters;

const genderList = [
    "Male",
    "Female",
    "Others"
]

const statusList = [
    "Active",
    "In Active"
]

const billList = [
    "Cash",
    "Insurance",
    "Credit"
]

const maritalStatus = [
    "Married",
    "Divorced",
    "Single"
]

const locationStatus = [
    "Dammam",
    "Khubar",
    "Al-hasa",
    "Jubail",
    "Qatif"
]