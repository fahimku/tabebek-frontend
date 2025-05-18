import {
    HeadTitle,
    HtmlTooltip,
    MoreIcon,
    TitleWrapper,
    Wrapper,
    boxWrapper,
    dataTableStyle,
} from '../../../../../services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import DropDown from 'src/components/ui/DropDown';
import { t } from 'i18next';
import { Box, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { Add, FilterAlt, FilterAltOff, MoreVert } from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleFilterEligibility } from './config/EligibilitySlice';
import EligibilityListTable from './components/EligibilityListTable';
import { useNavigate } from 'react-router-dom';
const EligibilityMain = () => {

    const dispatch = useDispatch();
    const { eligibilityFilter } = useSelector(state => state.EligibilitySlice)

    const navigate = useNavigate();       

    const { handleSubmit, control, watch } = useForm({
        defaultValues: {
            payer: eligibilityFilter?.payer || '',
            insurance: eligibilityFilter?.insurance || '',
            patient: eligibilityFilter?.patient || '',
            identifier_type: eligibilityFilter?.identifier_type || '',
            start_date:eligibilityFilter?.start_date || "",
            end_date:eligibilityFilter?.end_date || "",
            status:eligibilityFilter?.status || ''
        }
    });

    const [isShow, setIsShow] = useState(true)
    const [show, setShow] = useState(false)
    const [loading, setloading] = useState(false)
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRows, setTotalRows] = useState(0);

    const handlePayer = (data) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name:"payer",
            value:data
        }))
    }
    const handleInsurance = (data) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name:"insurance",
            value:data
        }))
    }
    const handleIdentifierType = (data) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name: "identifier_type",
            value:data
        }))
    }

    const handleStartDate = (newValue) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name: "start_date",
            value: newValue
        }))
    }
    const handleEndDate = (newValue) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name: "end_date",
            value: newValue
        }))
    }

    const handleStatus = (data) => {
        dispatch(handleFilterEligibility({
            check: "changeValue",
            name: "status",
            value: data
        }))
    }


    const handlePatientChange = (newValue) => {
        dispatch(
            handleFilterEligibility({
            check: 'changeValue',
            name: 'patient',
            value: newValue,
          })
        );
    };
    
    const handlePageChange = (page) => {};
    const handlePerRowsChange = (newPerPage, page) => {};

    
    const handleFilters = (data) => {
        console.log({eligibilityFilter})
    }

    const handleReset = () => {
        dispatch(handleFilterEligibility({
            check:"replaceObj"
        }))
    }
    
    const filters = (
        <Grid container spacing={2} component="form" marginTop marginBottom={2} noValidate onSubmit={handleSubmit((data) => handleFilters(data))} >
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="payer"
                    label={t("Payer")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    getOptionLabel={(option) => option?.name || ''}
                    changehandler={data => handlePayer(data)}
                    control={control}
                    rules={{
                        required:false
                    }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="insurance"
                    label={t("Insurance")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={data => handleInsurance(data)}
                    getOptionLabel={(option) => option?.name || ''}
                    control={control}
                    rules={{
                        required:false
                    }}
                />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <SearchPatientForFilter
                    pObj={eligibilityFilter?.patient}
                    onObjChange={handlePatientChange}
                />
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="identifier_type"
                    label={t("Identifier Type")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={data => handleIdentifierType(data)}
                    getOptionLabel={(option) => option?.name || ''}
                    control={control}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="start_date"
                    label={t('start_date')}
                    selected={eligibilityFilter?.start_date}
                    onChange={(date) => handleStartDate(date)}
                    control={control}
                    rules={{required:false}}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="end_date"
                    label={t('end_date')}
                    selected={eligibilityFilter?.end_date}
                    onChange={(date) => handleEndDate(date)}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="status"
                    label={t("Status")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={data => handleStatus(data)}
                    getOptionLabel={(option) => option?.name || ''}
                    control={control}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiSubmitBtn text={t('filter')} marginLeft={"0"}  />
            </Grid>
        </Grid>
    )

  return (
      <>
          <TitleWrapper>
              <HeadTitle>
                  <GoBack to="/insurance-dashboard" />
                  {t("Eligibility")}
              </HeadTitle>
              <Wrapper>
                  <HtmlTooltip
                      title={
                          <Typography variant="caption" color="inherit">
                              {t('filter')}
                          </Typography>
                      }
                  >
                      <IconButton
                          sx={{
                              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
                              color: (t) => (isShow ? t.palette.secondary.main : ''),
                          }}
                          onClick={() => setIsShow(!isShow)}
                      >
                          <FilterAlt />
                      </IconButton>
                  </HtmlTooltip>
                  <HtmlTooltip
                      title={
                          <Typography variant="caption" color="inherit">
                              {t('clear_filter')}
                          </Typography>
                      }
                  >
                      <IconButton onClick={handleReset}>
                          <FilterAltOff />
                      </IconButton>
                  </HtmlTooltip>
                  <MuiSubmitBtn
                      text={t('new')}
                      type="button"
                      width="5rem"
                      height="2rem"
                      textSize="16px"
                      startIcon={<Add />}
                      onClick={() => navigate('/nphies/eligibility-check')}
                  />

                  <IconButton onClick={(e) => setShow(e.currentTarget)}>
                      <MoreVert />
                  </IconButton>
              </Wrapper>
          </TitleWrapper>
          <Box sx={boxWrapper}>
              <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                  <MenuItem >Import</MenuItem>
                  <MenuItem >Export</MenuItem>
              </DropDown>
              {isShow && filters}
              <EligibilityListTable
                  loading={loading}
                  totalRows={totalRows}
                  handlePageChange={handlePageChange}
                  handlePerRowsChange={handlePerRowsChange}
              />
          </Box>

      </>
  )
}

export default EligibilityMain