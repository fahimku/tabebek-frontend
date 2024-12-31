import { Button, Grid, MenuItem } from '@mui/material'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import MuiTextField from 'src/components/form/MuiTextField'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import { handleRequestQuotationFilters } from '../config/RequestQuotationSlice'
import { t } from 'i18next'
import { useDispatch } from 'react-redux'
import MuiSelect from 'src/components/form/MuiSelect'

const RequestQuotationFilters = ({fetchList}) => {
    const dispatch = useDispatch()
    const { filtersRequestQuotation } = useSelector(state => state.RequestQuotationSlice)
      const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
    

    const { handleSubmit, control, reset, setValue, watch } = useForm({
        defaultValues: {
          business_unit_id: "",
          create_date: "",
          required_by: "",
          status: "",
          draft_number:""
        }
      });

    const handleBranchChange = (newValue) => {
        dispatch(handleRequestQuotationFilters({
            check: "CHANGE_VALUE",
            name: "business_unit_id",
            value:newValue?.id
        }))
    }

    const handleCreateDateChange = (newValue) => {
        dispatch(handleRequestQuotationFilters({
            check: "CHANGE_VALUE",
            name: "create_date",
            value: newValue,
        }))
    }

    const handleRequiredByChange = (newValue) => {
        dispatch(handleRequestQuotationFilters({
            check: "CHANGE_VALUE",
            name: "required_by",
            value: newValue,
        }))
    }

    const handleStatusChange = (newValue) => {
        dispatch(handleRequestQuotationFilters({
            check: "CHANGE_VALUE",
            name: "status",
            value: newValue,
        }))
    }

    const handleDraftNumberChange = (newValue) => {
        dispatch(handleRequestQuotationFilters({
            check: "CHANGE_VALUE",
            name: "draft_number",
            value: newValue,
        }))
    }

    const handleFilters = () => {
        fetchList();
    };
      
  return (
      <Grid container marginBottom component="form" spacing={2} novalidate onSubmit={handleSubmit(handleFilters)} >
          <Grid item xs={12} md={2} sm={4}>
              <MuiAutoComplete
                  name="business_unit_id"
                  label={t('Branch')}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  disableClearable={true}
                  list={logedinBusinessunitList}
                  value={filtersRequestQuotation.business_unit_id}
                  getOptionLabel={(option) => option?.name || logedinBusinessunitList[0]?.name}
                  changehandler={handleBranchChange}
                  control={control}
                  rules={{
                      required: false,
                  }}
              />
          </Grid>
          <Grid item xs={12} md={2} sm={4} >
              <CustomDatePicker
                  name="create_date"
                  label={t("Create Date")}
                  selected={filtersRequestQuotation.create_date}
                  onChange={newValue => handleCreateDateChange(newValue)}
                  control={control}
                  rules={{
                      required: false
                  }}
              />
          </Grid>
          <Grid item xs={12} md={2} sm={4} >
              <CustomDatePicker
                  name="required_by"
                  label={t("Required By")}
                  selected={filtersRequestQuotation?.required_by}
                  onChange={newValue => handleRequiredByChange(newValue)}
              />
          </Grid>
          <Grid item xs={12} md={2} sm={4}>
              <MuiSelect
                  name="status"
                  label={t('status')}
                  value={filtersRequestQuotation?.status}
                  changeHandler={(newValue) => handleStatusChange(newValue)}
                  
              >
                  <MenuItem value="">Choose</MenuItem>
                  {statusList.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                  ))}
              </MuiSelect>
          </Grid>
          <Grid item xs={12} sm={4} md={2}>
              <MuiTextField
                  name="draft_number"
                  label={t("Draft Number")}
                  inputValue={filtersRequestQuotation?.draft_number}
                  changehandler={newValue => handleDraftNumberChange(newValue)}
                  control={control}
                  rules={{
                      required: false
                  }}
              />
          </Grid>
          <Grid item xs={12} sm={4} md={2}>
              <Button type="submit" variant='outlined'>
                  Filters
              </Button>
          </Grid>
      </Grid>
  )
}


export default RequestQuotationFilters

const statusList = ["Draft","Approved"]