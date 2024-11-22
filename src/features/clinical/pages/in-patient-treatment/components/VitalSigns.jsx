import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { handleVitalSigns } from '../../../../clinical/config/ClinicalSlice';
import { HeadTitle } from '../../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../../components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import MuiSelect from '../../../../../components/form/MuiSelect';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import { useLocation } from 'react-router-dom';
import { SingleAptClinicVitalSigns } from 'src/features/clinical/config/ClinicalApi';
import VitalSkeleton from '../skeletons/VitalSkeleton';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';

const VitalSign = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { vital_sign, vitalSignsList, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (vitalSignsList?.length === 0) {
      if (dataFetchRef.current) return;
      setLoading(true);
      dataFetchRef.current = true;
      // dispatch(handleClinicalReset());
      dispatch(SingleAptClinicVitalSigns(aptId))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  }, []);

  const calculateBmi = (height, weight) => {
    var heightInCM = height * 30.48;
    var bmi = (weight / ((heightInCM * heightInCM) / 10000)).toFixed(2);

    handleChange(bmi, 'bmi');

    if (bmi < 18.5) {
      handleChange('Underweight 😒', 'bmi_status');
    }

    //If BMI is >=18.5 and <=24.9
    else if (bmi >= 18.5 && bmi <= 24.9) {
      handleChange('Normal Weight 😍', 'bmi_status');
    }

    //If BMI is >= 25 and <= 29.9
    else if (bmi >= 25 && bmi <= 29.9) {
      handleChange('Overweight 😮', 'bmi_status');
    }

    //If BMI is <= 30
    else {
      handleChange('Obese 😱', 'bmi_status');
    }
  };

  const handleChange = (newValue, name) => {
    setIsDraft(true);
    dispatch(
      handleVitalSigns({
        newValue,
        name,
        type: 'single',
      })
    );
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const tableColumns = [
    {
      name: 'AVPU',
      sortable: false,
      selector: (row) => row?.avpu || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.avpu || '-'} />,
    },
    {
      name: 'Date & Time',
      sortable: false,
      selector: (row) => row?.created_at || '-',
      width: '150px',
      cell: (row) => (
        <CustomTableCell value={row?.created_at ? moment(row?.created_at).format('DD-MM-YYYY hh:mm A') : '-'} />
      ),
    },
    {
      name: 'blood group',
      sortable: false,
      selector: (row) => row?.blood_group || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.blood_group || '-'} />,
    },
    {
      name: 'blood sugar',
      sortable: false,
      selector: (row) => row?.blood_sugar || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.blood_sugar || '-'} />,
    },
    {
      name: 'BMI',
      sortable: false,
      selector: (row) => row?.bmi || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.bmi || '-'} />,
    },
    {
      name: 'BMI(status)',
      sortable: false,
      selector: (row) => row?.bmi_status || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.bmi_status || '-'} />,
    },
    {
      name: 'BP diastolic',
      sortable: false,
      selector: (row) => row?.bp_diastolic || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.bp_diastolic || '-'} />,
    },
    {
      name: 'BP systolic',
      sortable: false,
      selector: (row) => row?.bp_systollc || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.bp_systollc || '-'} />,
    },
    {
      name: 'EMI status',
      sortable: false,
      selector: (row) => row?.emi_status || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.emi_status || '-'} />,
    },
    {
      name: 'head circumf.',
      sortable: false,
      selector: (row) => row?.head_circumference || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.head_circumference || '-'} />,
    },
    {
      name: 'heart rate',
      sortable: false,
      selector: (row) => row?.heart_rate || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.heart_rate || '-'} />,
    },
    {
      name: 'height',
      sortable: false,
      selector: (row) => row?.height || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.height || '-'} />,
    },
    {
      name: 'mobility',
      sortable: false,
      selector: (row) => row?.mobility || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.mobility || '-'} />,
    },
    {
      name: 'o 2 saturation',
      sortable: false,
      selector: (row) => row?.o_two_saturation || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.o_two_saturation || '-'} />,
    },
    {
      name: 'O supple.',
      sortable: false,
      selector: (row) => row?.oxygen_supplementation || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.oxygen_supplementation || '-'} />,
    },
    {
      name: 'pluse',
      sortable: false,
      selector: (row) => row?.pulse || '-',
      width: '150px',
      cell: (row) => <CustomTableCell value={row?.pulse || '-'} />,
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
    },
  ];

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      {loading ? (
        <VitalSkeleton />
      ) : (
        <Grid container spacing={2} marginBottom={0} marginTop={0}>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bp_systollc"
              label={t('Systolic B.P.')}
              placeholder={t('Systolic B.P.')}
              inputValue={vital_sign?.bp_systollc}
              changehandler={(newValue) => handleChange(newValue, 'bp_systollc')}
            >
              mmHg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bp_diastolic"
              label={t('Diastolic B.P')}
              placeholder={t('Diastolic B.P')}
              inputValue={vital_sign?.bp_diastolic}
              changehandler={(newValue) => handleChange(newValue, 'bp_diastolic')}
            >
              mmHg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="temperature"
              label={t('Temperature')}
              placeholder={t('Temperature')}
              type="number"
              inputValue={vital_sign?.temperature}
              changehandler={(newValue) => handleChange(newValue, 'temperature')}
            >
              <span
                style={{
                  position: 'absolute',
                  fontSize: '6px',
                  top: '0',
                  right: '1.3rem',
                }}
              >
                o
              </span>
              F
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="height"
              label={t('Height')}
              placeholder={t('Height')}
              type="number"
              inputValue={vital_sign?.height}
              changehandler={(newValue) => {
                handleChange(newValue, 'height');
                calculateBmi(newValue, vital_sign.weight);
              }}
            >
              feet
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="weight"
              label={t('Weight')}
              placeholder={t('Weight')}
              type="number"
              inputValue={vital_sign?.weight}
              changehandler={(newValue) => {
                handleChange(newValue, 'weight');
                calculateBmi(vital_sign.height, newValue);
              }}
            >
              kg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bmi"
              label={t('BMI')}
              placeholder={t('BMI')}
              readOnly={true}
              inputValue={vital_sign?.bmi}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bmi_status"
              label={t('BMI(status)')}
              placeholder={t('BMI(status)')}
              readOnly={true}
              inputValue={vital_sign?.bmi_status}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="respiratory_rate"
              label={t('Respiratory Rate')}
              placeholder={t('Respiratory Rate')}
              type="number"
              inputValue={vital_sign?.respiratory_rate}
              changehandler={(newValue) => handleChange(newValue, 'respiratory_rate')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="heart_rate"
              label={t('Heart Rate(BPM)')}
              placeholder={t('Heart Rate(BPM)')}
              type="number"
              inputValue={vital_sign?.heart_rate}
              changehandler={(newValue) => handleChange(newValue, 'heart_rate')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              name="urine_output"
              label={t('Urine Output')}
              placeholder={t('Urine Output')}
              disabled={disabledStatus}
              inputValue={vital_sign?.urine_output}
              changehandler={(newValue) => handleChange(newValue, 'urine_output')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="blood_sugar"
              label={t('Blood Sugar(R)')}
              placeholder={t('Blood Sugar(R)')}
              inputValue={vital_sign?.blood_sugar}
              changehandler={(newValue) => handleChange(newValue, 'blood_sugar')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              name="spo_two"
              label={t('SPO2')}
              placeholder={t('SPO2')}
              disabled={disabledStatus}
              inputValue={vital_sign?.spo_two}
              changehandler={(newValue) => handleChange(newValue, 'spo_two')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="avpu"
              label={t('AVPU')}
              inputValue={vital_sign?.avpu}
              changeHandler={(newValue) => handleChange(newValue, 'avpu')}
              displayEmpty
            >
              <MenuItem value={''} disabled>
                {'Choose'}
              </MenuItem>
              {avpuList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="trauma"
              label={t('Trauma')}
              placeholder={t('Trauma')}
              inputValue={vital_sign?.trauma}
              changeHandler={(newValue) => handleChange(newValue, 'trauma')}
            >
              {traumaList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="mobility"
              label={t('Mobility')}
              placeholder={t('Mobility')}
              inputValue={vital_sign?.mobility}
              changeHandler={(newValue) => handleChange(newValue, 'mobility')}
            >
              {mobilityList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="oxygen_supplementation"
              label={t('Oxygen Supplementation')}
              placeholder={t('Oxygen Supplementation')}
              inputValue={vital_sign?.oxygen_supplementation}
              changeHandler={(newValue) => handleChange(newValue, 'oxygen_supplementation')}
            >
              {oxygenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="vital_taken"
              label={t('Vital Taken')}
              placeholder={t('Vital Taken')}
              inputValue={vital_sign?.vital_taken}
              changeHandler={(newValue) => handleChange(newValue, 'vital_taken')}
            >
              {vitalTakenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="waist"
              label={t('Waist(cm)')}
              placeholder={t('Waist(cm)')}
              type="number"
              inputValue={vital_sign?.waist}
              changehandler={(newValue) => handleChange(newValue, 'waist')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="pulse"
              label={t('Pulse')}
              placeholder={t('Pulse')}
              type="number"
              inputValue={vital_sign?.pulse}
              changehandler={(newValue) => handleChange(newValue, 'pulse')}
            >
              bpm
              {/* beats each minute */}
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="sugar_level"
              label={t('Sugar Level')}
              placeholder={t('Sugar Level')}
              type="number"
              inputValue={vital_sign?.sugar_level}
              changehandler={(newValue) => handleChange(newValue, 'sugar_level')}
            >
              mg/dL
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="head_circumference"
              label={t('Head Circumference')}
              placeholder={t('Head Circumference')}
              type="number"
              inputValue={vital_sign?.head_circumference}
              changehandler={(newValue) => handleChange(newValue, 'head_circumference')}
            >
              cm
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="o_two_saturation"
              label={t('O2 Saturation')}
              placeholder={t('O2 Saturation')}
              type="number"
              inputValue={vital_sign?.o_two_saturation}
              changehandler={(newValue) => handleChange(newValue, 'o_two_saturation')}
            >
              %
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="respiration"
              label={t('Respiration')}
              placeholder={t('Respiration')}
              type="number"
              inputValue={vital_sign?.respiration}
              changehandler={(newValue) => handleChange(newValue, 'respiration')}
            >
              cpm
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="waist_size"
              label={t('Waist Size')}
              placeholder={t('Waist Size')}
              type="number"
              inputValue={vital_sign?.waist_size}
              changehandler={(newValue) => handleChange(newValue, 'waist_size')}
            >
              inch
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="blood_group"
              label={t('Blood Group')}
              placeholder={t('Blood Group')}
              inputValue={vital_sign?.blood_group}
              changeHandler={(newValue) => handleChange(newValue, 'blood_group')}
            >
              {bloodGroupList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="emi_status"
              label={t('Emi Status')}
              placeholder={t('Emi Status')}
              type="number"
              inputValue={vital_sign?.emi_status}
              changehandler={(newValue) => handleChange(newValue, 'emi_status')}
            >
              m
            </MuiTextField>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              disabled={disabledStatus}
              rows={3}
              multiline={true}
              name="comment"
              label={t('Comments')}
              placeholder={t('Comments')}
              inputValue={vital_sign?.comment}
              changehandler={(newValue) => handleChange(newValue, 'comment')}
            />
          </Grid>
          <Grid item xs={12}>
            <HeadTitle>{t('Current vitals')}</HeadTitle>
          </Grid>

          <Grid item xs={12}>
            <DataTable
              title={''}
              columns={visibleColumns}
              data={vitalSignsList}
              pagination
              paginationComponent={DataTablePagination}
              direction="auto"
              responsive
              subHeaderAlign="right"
              fixedHeader
              highlightOnHover
              pointerOnHover
              customStyles={customStyles}
            />
          </Grid>
        </Grid>
      )}
      {open && (
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={['Name']}
          handleCheckboxChange={handleCheckboxChange}
        />
      )}
    </>
  );
};

export default VitalSign;

const bloodGroupList = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const avpuList = ['Reacts to voice', 'Reacts to pain', 'unresponsive', 'confused', 'Alert', 'New Agitation'];
const traumaList = ['True', 'False'];
const mobilityList = ['Walking', 'With Help', 'Stretcher/Immobile', 'Normal for age'];
const oxygenList = ['True', 'False'];
const vitalTakenList = ['pre-operator', 'post-operator'];

// If your BMI is less than 18.5, it falls within the underweight range.
// If your BMI is 18.5 to 24.9, it falls within the Healthy Weight range.
// If your BMI is 25.0 to 29.9, it falls within the overweight range
