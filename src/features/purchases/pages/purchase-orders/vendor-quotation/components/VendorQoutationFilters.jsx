import { Button, Grid } from '@mui/material'
import { t } from 'i18next';
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleVendorQoutationFilters } from '../config/VendorQoutationSlice';
import { GetAllVendors } from '../config/VendorQoutationApi';
import MuiTextField from 'src/components/form/MuiTextField';
import { toast } from 'react-toastify';

const VendorQoutationFilters = ({ control }) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    const { filtersVendorQoutation , allVendors } = useSelector(state => state.VendorQoutationSlice);

    useEffect(() => {
        if (filtersVendorQoutation?.business_unit_id?.id) {
            const body = { search: '' }
            dispatch(GetAllVendors(body));
        }
    },[filtersVendorQoutation?.business_unit_id])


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
                value:newValue
            })
        )
    }

    const handleEndDate = newValue => {
        dispatch(
            handleVendorQoutationFilters({
                check: "CHANGE_VALUE",
                name: "end_date",
                value:newValue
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

    const handleStaus = newValue => {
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
      <>
          <Grid item xs={12} sm={6} md={3} lg={2} >
              <MuiAutoComplete
                name="business_unit_id"
                label={t('Branch')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                disableClearable={true}
                list={logedinBusinessunitList}
                value={filtersVendorQoutation.business_unit_id}
                getOptionLabel={(option) => option?.name || logedinBusinessunitList[0]?.name}
                changehandler={newValue =>handleBranchChange(newValue)}
                control={control}
                rules={{
                    required: false,
                }}
            />
        </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <MuiAutoComplete
                  name="vendor_id"
                  label={t("Vendors")}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  disableClearable={true}
                  list={allVendors}
                  value={filtersVendorQoutation?.vendor_id}
                  changehandler={newValue => handleVendorId(newValue)}
                  getOptionLabel={option => option?.name || ""}
                  onOpen={() => {
                      if (!filtersVendorQoutation?.business_unit_id) {
                          toast.warning("Please, select the business unit first")
                      }
                  }}
                  control={control}
                  rules={{
                      required:false
                  }}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <CustomDatePicker
                  name="start_date"
                  label={t("Start Date")}
                  selected={filtersVendorQoutation.start_date}
                  onChange={newValue => handleStartDate(newValue)}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <CustomDatePicker
                  name="end_date"
                  label={t("End Date")}
                  selected={filtersVendorQoutation.end_date}
                  onChange={newValue => handleEndDate(newValue)}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <CustomDatePicker
                  name="valid_till"
                  label={t("valid Till")}
                  selected={filtersVendorQoutation.valid_till}
                  onChange={newValue => handleValidTill(newValue)}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <MuiAutoComplete
                  name="status"
                  label={t("Status")}
                  isOptionEqualToValue={(option, value) => option === value}
                  disableClearable={true}
                  list={statusList}
                  value={filtersVendorQoutation.status}
                  getOptionLabel={(option) => option || ""}
                  changehandler={newValue => handleStaus(newValue)}
              />
          </Grid>
          <Grid item xs={12} sm={6} md={3} xl={2}>
              <MuiTextField
                    name="draft_number"
                    label={t("Draft Number")}
                    inputValue={filtersVendorQoutation?.draft_number}
                    changehandler={newValue => handleDraftNumber(newValue)}
                    
                />
          </Grid>

          <Grid item xs={12} sm={6} md={3} xl={2}>
              <Button variant='outlined' type="submit" >
                  Filters
              </Button>
          </Grid>
      </>
  )
}

export default VendorQoutationFilters

const statusList = [
    "Draft",
    "Approved"
]