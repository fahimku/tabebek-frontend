import { t } from 'i18next';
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
import { Box, Grid, IconButton, MenuItem, Tooltip, Typography } from '@mui/material';
import { Add, Cached, Chat, FilterAlt, FilterAltOff, MoreVert, Shield } from '@mui/icons-material';
import { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import { Controller, useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { handleFilterPreauthorization } from './config/PreauthorizationSlice';
import { useSelector } from 'react-redux';
import PreauthorizationTable from './components/PreauthorizationTable';
const PreauthorizationMain = () => {
    const dispatch = useDispatch();
    const { preauthorizationFilter } = useSelector(state => state.PreauthorizationSlice);
    const { handleSubmit , control, setValue,watch, reset } = useForm({
        defaultValues:{}
    })
    const navigate = useNavigate();

    const [isShow, setIsShow] = useState(true);
    const [show, setShow] = useState(false);
    const [loading, setloading] = useState(false)
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [totalRows, setTotalRows] = useState(0);

    const handleReset = () => {
        dispatch(handleFilterPreauthorization({
            check:"replaceObj"
        }))
     }

    const handleFilters =data =>{}
    
    const handlePayer = (data) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "payer",
            value: data
        }))
    }
    const handleInsurance = (data) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "insurance",
            value: data
        }))
    }
    const handleIdentifierType = (data) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "identifier_type",
            value: data
        }))
    }

    const handleStartDate = (newValue) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "start_date",
            value: newValue
        }))
    }
    const handleEndDate = (newValue) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "end_date",
            value: newValue
        }))
    }
    const handleReferenceNumber = (newValue) => {
        dispatch(handleFilterPreauthorization({
            check: "changeValue",
            name: "reference_number",
            value: newValue
        }))
    }

    const handlePatientChange = (newValue) => {
        dispatch(
            handleFilterPreauthorization({
                check: 'changeValue',
                name: 'patient',
                value: newValue,
            })
        );
    };
    const handlePreauthType = (newValue) => {
        dispatch(
            handleFilterPreauthorization({
                check: 'changeValue',
                name: 'preauthorization_type',
                value: newValue,
            })
        );
    };
    const handleSubPreauthType = (newValue) => {
        dispatch(
            handleFilterPreauthorization({
                check: 'changeValue',
                name: 'preauthorization_sub_type',
                value: newValue,
            })
        );
    };
    const handleIndentifierNumber = (newValue) => {
        dispatch(
            handleFilterPreauthorization({
                check: 'changeValue',
                name: 'identifier_number',
                value: newValue,
            })
        );
    };
    const handlePreauthStatus = (newValue) => {
        dispatch(
            handleFilterPreauthorization({
                check: 'changeValue',
                name: 'preauthorization_status',
                value: newValue,
            })
        );
    };

    const handlePageChange = (page) => { };
    const handlePerRowsChange = (newPerPage, page) => { };

    const filters = (
        <Grid
            container
            spacing={2}
            component={"form"}
            noValidate
            marginTop
            marginBottom={2}
            onSubmit={handleSubmit((data) => handleFilters(data))}
        >
            {/* Autocomplete and Inputs */}
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="payer"
                    label={t("Payer")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    getOptionLabel={(option) => option?.name || ""}
                    changehandler={(data) => handlePayer(data)}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="insurance"
                    label={t("Insurance")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={(data) => handleInsurance(data)}
                    getOptionLabel={(option) => option?.name || ""}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <SearchPatientForFilter
                    pObj={preauthorizationFilter?.patient}
                    onObjChange={handlePatientChange}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="identifier_type"
                    label={t("Identifier Type")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={(data) => handleIdentifierType(data)}
                    getOptionLabel={(option) => option?.name || ""}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="start_date"
                    label={t("start_date")}
                    selected={preauthorizationFilter?.start_date}
                    onChange={(date) => handleStartDate(date)}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <CustomDatePicker
                    name="end_date"
                    label={t("end_date")}
                    selected={preauthorizationFilter?.end_date}
                    onChange={(date) => handleEndDate(date)}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiTextField
                    name="reference_number"
                    label="Reference Number"
                    placeholder="Reference Number"
                    control={control}
                    inputValue={preauthorizationFilter?.reference_number}
                    changehandler={(newValue) => handleReferenceNumber(newValue)}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="preauthorization_type"
                    label={t("Preauthorization Type")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={(data) => handlePreauthType(data)}
                    getOptionLabel={(option) => option?.name || ""}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="preauthorization_sub_type"
                    label={t("Preauthorization Sub Type")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={(data) => handleSubPreauthType(data)}
                    getOptionLabel={(option) => option?.name || ""}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} md={3}>
                <MuiTextField
                    name="identifier_number"
                    label="Identifier Number"
                    placeholder="Identifier Number"
                    inputValue={preauthorizationFilter?.identifier_number}
                    changehandler={(newValue) => handleIndentifierNumber(newValue)}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
                <MuiAutoComplete
                    name="preauthorization_status"
                    label={t("Preauthorization Status")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={false}
                    changehandler={(data) => handlePreauthStatus(data)}
                    getOptionLabel={(option) => option?.name || ""}
                    control={control}
                    rules={{ required: false }}
                />
            </Grid>

            {/* Response Toggle Buttons */}
            <Grid item xs={12} sm={6} md={3}>
                <Grid container spacing={2}>
                    {[
                        {
                            name: "second_response",
                            tooltip: "Second Response",
                            icon: Cached,
                            paletteKey: "success",
                            borderColor: "success.main",
                            checkedColor: "#00894f",
                        },
                        {
                            name: "communication",
                            tooltip: "Communication",
                            icon: Chat,
                            paletteKey: "warning",
                            borderColor: "warning.main",
                            checkedColor: "#f4a100",
                        },
                        {
                            name: "advance_preauthorization",
                            tooltip: "Advanced Authorization",
                            icon: Shield,
                            paletteKey: "primary",
                            borderColor: "primary.main",
                            checkedColor: "#084298",
                        },
                    ].map((opt) => (
                        <Grid item xs={4} key={opt.name}>
                            <Controller
                                name={opt.name}
                                control={control}
                                render={({ field }) => {
                                    const IconComponent = opt.icon;
                                    return (
                                        <Tooltip title={opt.tooltip} arrow>
                                            <Box
                                                component="span"
                                                sx={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    border: "1px solid",
                                                    borderColor: field.value ? opt.borderColor : "grey.400",
                                                    borderRadius: 1,
                                                    p: 1,
                                                    cursor: "pointer",
                                                    userSelect: "none",
                                                    bgcolor: field.value
                                                        ? (theme) => theme.palette[opt.paletteKey].light
                                                        : "transparent",
                                                    gap: 1,
                                                }}
                                                onClick={() => field.onChange(!field.value)}
                                            >
                                                <IconComponent
                                                    sx={{
                                                        color: field.value ? opt.checkedColor : "text.secondary",
                                                    }}
                                                />
                                                {field.value ? (
                                                    <svg width="18" height="18" viewBox="0 0 512 512">
                                                        <path
                                                            d="M369.16 174.77c7.81 7.81 7.81 20.48 0 28.29L234.99 337.23c-7.81 7.81-20.47 7.81-28.29 0l-63.87-63.88c-7.81-7.81-7.81-20.47 0-28.28 7.81-7.81 20.47-7.81 28.28 0l49.73 49.73L340.86 175.75c7.81-7.81 20.48-7.81 28.29 0zM512 256c0 141.5-114.52 256-256 256S0 397.5 0 256 114.52 0 256 0s256 114.52 256 256zm-40 0c0-119.39-96.62-216-216-216S40 136.61 40 256s96.62 216 216 216 216-96.62 216-216z"
                                                            fill={opt.checkedColor}
                                                        />
                                                    </svg>
                                                ) : (
                                                    <svg width="18" height="18" viewBox="0 0 512 512">
                                                        <circle
                                                            cx="256"
                                                            cy="256"
                                                            r="216"
                                                            stroke="#bcbcbc"
                                                            strokeWidth="40"
                                                            fill="none"
                                                        />
                                                    </svg>
                                                )}
                                            </Box>
                                        </Tooltip>
                                    );
                                }}
                            />
                        </Grid>
                    ))}
                </Grid>
            </Grid>
                <Grid item xs={12} md={3}>
                    <MuiSubmitBtn text={t('filter')} marginLeft={"0"} />
                </Grid>

        </Grid>
    );
      


  return (
      <>
          <TitleWrapper>
              <HeadTitle>
                  <GoBack to="/insurance-dashboard" />
                  {t("Preauthorization")}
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
                      onClick={() => navigate('/nphies/preauthorization')}
                  />

                  <IconButton onClick={(e) => setShow(e.currentTarget)}>
                      <MoreVert />
                  </IconButton>
              </Wrapper>
          </TitleWrapper>
          <Box sx={boxWrapper} >
              <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                  <MenuItem >Import</MenuItem>
                  <MenuItem >Export</MenuItem>
              </DropDown>
              {isShow && filters}
              <PreauthorizationTable
                  loading={loading}
                  totalRows={totalRows}
                  handlePageChange={handlePageChange}
                  handlePerRowsChange={handlePerRowsChange}
              />
          </Box>
        
      </>
  )
}

export default PreauthorizationMain