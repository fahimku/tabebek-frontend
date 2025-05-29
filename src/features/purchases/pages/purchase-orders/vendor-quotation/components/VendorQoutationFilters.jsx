import { Autocomplete, Button, Grid, MenuItem, TextField } from '@mui/material'
import { t } from 'i18next';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleVendorQoutationFilters } from '../config/VendorQoutationSlice';
import { GetAllVendors } from '../config/VendorQoutationApi';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import moment from 'moment';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const VendorQoutationFilters = ({ control ,isShowFilters , watch}) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const { filtersVendorQoutation, allVendors } = useSelector(state => state.VendorQoutationSlice);
    

    useEffect(() => {
        if (logedinBusinessunitList?.length > 0) {
            dispatch(
                handleVendorQoutationFilters({
                    check: "CHANGE_VALUE",
                    name: "business_unit_id",
                    value: logedinBusinessunitList[0]
                })
            )
            if (filtersVendorQoutation?.business_unit_id?.id || logedinBusinessunitList?.length > 0) {
                const body = { search: '' }
                dispatch(GetAllVendors(body));
            }
        }
    }, [logedinBusinessunitList])

    const handleBranchChange = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "business_unit_id",
                value:newValue
            })
        )
    }

    const handleStartDate = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "start_date",
                value: newValue
            })
        )
    }

    const handleEndDate = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "end_date",
                value: newValue
            })
        )
    }

    const handleValidTill = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "valid_till",
                value: newValue
            })
        )
    };

    const handleStatus = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "status",
                value:newValue
            })
        )
    }

    const handleVendorId = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "vendor_id",
                value:newValue
            })
        )
    }

    const handleDraftNumber = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "draft_number",
                value:newValue
            })
        )
    }

  return (
      isShowFilters && (<>
        <Grid item xs={12} sm={6} md={3} lg={3} >
              <MuiAutoComplete
                name="business_unit_id"
                label={t('Business Unit')}
                list={logedinBusinessunitList}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  disableClearable={true}
                // getOptionLabel={(option) => option.name || logedinBusinessunitList[0]?.name}
                getOptionLabel={(option) => option.name || ""}
                // value={filtersVendorQoutation?.business_unit_id || logedinBusinessunitList[0]}
                value={filtersVendorQoutation?.business_unit_id || ""}
                changehandler={newValue =>handleBranchChange(newValue)}
                
                control={control}
                rules={{
                    required: false,
                }}
            />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <MuiAutoComplete
                size="small"
                name="vendor_id"
                label={t("Vendors")}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                disableClearable={true}
                
                list={allVendors ||[]}
                disabled={!filtersVendorQoutation?.business_unit_id}
                  value={watch("vendor_id")?.id || ""}
                  changehandler={newValue => handleVendorId(newValue)}
                getOptionLabel={option => option?.name || ""}
                isRequired={false}
                control={control}
                rules={{
                    required:false
                }}
            />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <CustomDatePicker
                  name="start_date"
                  label={t("Start Date")}
                  selected={filtersVendorQoutation.start_date}
                  onChange={newValue => handleStartDate(newValue)}
              />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <CustomDatePicker
                  name="end_date"
                  label={t("End Date")}
                  selected={filtersVendorQoutation.end_date}
                  onChange={newValue => handleEndDate(newValue)}
              />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <CustomDatePicker
                  name="valid_till"
                  label={t("Valid Till")}
                  selected={filtersVendorQoutation.valid_till}
                  onChange={newValue => handleValidTill(newValue)}
              />
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <MuiSelect
                  name="status"
                  label={t('status')}
                  value={filtersVendorQoutation?.status}
                  changeHandler={(newValue) => handleStatus(newValue)}

              >
                  <MenuItem value="">Choose</MenuItem>
                  {statusList.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
        </Grid>
        <Grid item xs={12} sm={6} md={3} xl={3}>
              <MuiTextField
                    name="draft_number"
                    label={t("Draft Number")}
                    inputValue={filtersVendorQoutation?.draft_number}
                    changehandler={newValue => handleDraftNumber(newValue)}
                    placeholder="123456"
                />
        </Grid>

          <Grid item xs={12} sm={6} md={3} xl={2}>
              <MuiSubmitBtn variant='outlined' text="Filters"/>
                  
          </Grid>
      </>)
  )
}

export default VendorQoutationFilters

const statusList = [
    "Draft",
    "Approved",
    "Cancelled",
    "Stopped"
]