import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Button, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { ClassApptServices } from '../../../config/ApptClassApi';
import i18n from 'src/i18n/i18n';
import {
  handleAddGlobalServices,
  handleAddPatientServices,
  removeServicesFromUsers,
} from '../../../config/ApptClassSlice';
import MuiModal from 'src/components/ui/MuiModal';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

const AllServices = () => {
  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [alreadyAssigned, setAlreadyAssigned] = useState({ open: false, services: [] });
  const [isConfirm, setIsConfirm] = useState({ open: false, services: [] });

  const dispatch = useDispatch();
  const { clsServicesApiCallingObj, singlePatientObj, assignPatientJson, isOpenServiceModel } = useSelector(
    ({ ApptClassSlice }) => ApptClassSlice
  );

  const { userData } = useSelector((state) => state.AuthSlice);

  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue, watch, getValues } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
    },
  });

  const body = {
    buId: userData?.default_login_business_unit_id,
    obj: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      practitioner_id: clsServicesApiCallingObj?.practitioner_id,
    },
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetClassification(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('classification_id', null);
          setClassff(data?.data);
        }
      });
    dispatch(ClassApptServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setFilteredData(data?.data);
          setValue('search', '');
        }
      });
  }, []);

  const handleSearch = useCallback(
    (newValue) => {
      const filterList = list
        ?.filter((item) => {
          if (!newValue) {
            return item;
          } else if (
            item?.code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
            item?.nphies_code?.toString().toLowerCase().includes(newValue.toString().toLowerCase()) ||
            item[i18n.dir() !== 'ltr' ? 'english_description' : 'arabic_description']
              ?.toString()
              .toLowerCase()
              .includes(newValue.toString().toLowerCase())
          ) {
            return item;
          }
        })
        .map((i) => i);

      setFilteredData(filterList); // Update filteredData state
    },
    [list]
  );

  // Function to find assigned services for a patient
  const findAssignedServices = (patientData, globalServiceList) => {
    const assignedServices = [];

    // Iterate through each service in the patient's serviceData array
    patientData.serviceData.forEach((assignedService) => {
      // Find the corresponding service in the globalServiceList using the id
      const matchingService = globalServiceList.find((service) => service.id === assignedService.id);

      // If a matching service is found, add it to the assignedServices array
      if (matchingService) {
        assignedServices.push(matchingService);
      }
    });

    return assignedServices;
  };

  const handleAddData = (data = selectedRows) => {
    if (isOpenServiceModel.isForGlobal) {
      // Example: Loop through each patient in assignPatientJson and find assigned services
      const isAlreadyExistingArr = [];
      const existingServicesSet = new Set();

      assignPatientJson.forEach((patientData) => {
        const assignedServices = findAssignedServices(patientData, data);

        // Filter out services that are already in the existingServicesSet
        const newServices = assignedServices.filter((service) => !existingServicesSet.has(service.id));

        // Add the new services to the existingServicesSet
        newServices.forEach((service) => {
          existingServicesSet.add(service.id);
        });

        // Push only the new services into isAlreadyExistingArr
        isAlreadyExistingArr.push(...newServices);

        // console.log(`Assigned services for patient ${patientData.patientData.name}:`, assignedServices);
      });

      const finalExtingArr = [...alreadyAssigned.services, ...new Set(isAlreadyExistingArr.flat())];

      if (finalExtingArr.length === 0) {
        return dispatch(
          handleAddGlobalServices({
            data,
          })
        );
      }
      return setAlreadyAssigned({
        open: true,
        services: finalExtingArr,
      });

      // return dispatch(removeServicesFromUsers(finalExtingArr));
    }
    dispatch(
      handleAddPatientServices({
        pId: singlePatientObj?.patientData?.id,
        data,
      })
    );
  };

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Description',
      sortable: false,
      selector: (row) => row[i18n.dir() !== 'ltr' ? 'english_description' : 'arabic_description'] || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      selector: (row) => row?.discount_amount || 0,
    },
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleAddData([row])}>
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  useEffect(() => {
    // Form a filter object based on form values
    const filters = {
      classificationName: watch('classification_id')?.classification_information?.name || null,
      subClassificationName: watch('sub_classification_id')?.name || null,
    };

    // Filter the originalData based on form values
    const filteredList = list.filter((item) => {
      const matchClassification =
        filters.classificationName === null || item.classification_information?.name === filters.classificationName;

      const matchSubClassification =
        filters.subClassificationName === null ||
        (filters.classificationName === null
          ? true // If classification is null, consider all sub-classifications
          : item.sub_classification_information?.name === filters.subClassificationName);

      return matchClassification && matchSubClassification;
    });

    setValue('search', '');
    setFilteredData(filteredList);
  }, [watch('sub_classification_id'), watch('classification_id'), list]);

  useEffect(() => {
    if (isConfirm) {
      setIsConfirm(false);
      setAlreadyAssigned({
        open: false,
        services: [],
      });
    }
  }, [isConfirm]);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = useMemo(
    () => (
      <Button variant="outlined" onClick={() => handleAddData()} sx={{ textTransform: 'none', mr: '.5rem' }}>
        Assign All ({selectedRows.length || 0})
      </Button>
    ),
    [selectedRows]
  );

  // console.log('alreadyAssigned -->', alreadyAssigned);

  return (
    <>
      <DataTable
        title={
          <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit()}>
            <Grid item xs={12} md={3}>
              <MuiTextField
                name="search"
                label={t('Search')}
                control={control}
                rules={{
                  required: false,
                }}
                changehandler={(newValue) => handleSearch(newValue)}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiAutoComplete
                name="classification_id"
                label={t('Classification')}
                control={control}
                list={Classff}
                getOptionLabel={(option) => option?.classification_information?.name || ''}
                changehandler={(data) => {
                  setValue('sub_classification_id', data?.sub_classification[0]);
                  setSubClassff(data?.sub_classification);
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <MuiAutoComplete
                name="sub_classification_id"
                label={t('Sub Classification')}
                control={control}
                list={subClassff}
                getOptionLabel={(option) => option.name || ''}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        }
        columns={tableColumns}
        data={filteredData}
        pagination
        paginationComponent={CustomTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
        selectableRows
        onSelectedRowsChange={handleRowSelected}
        contextActions={contextActions}
      />

      {alreadyAssigned.open && (
        <DoubleCheckModal
          open={alreadyAssigned.open}
          close={() =>
            setAlreadyAssigned({
              open: false,
              services: [],
            })
          }
        >
          <Typography align="center"> Following services are already assigned to patients: </Typography>
          <Grid container>
            {alreadyAssigned?.services.length > 0 &&
              alreadyAssigned?.services?.map((service) => {
                return (
                  <Grid item xs={4} my={0.5}>
                    <Typography align="center">
                      {' '}
                      code : <span style={{ color: 'red' }}>{service?.code}</span>
                    </Typography>
                  </Grid>
                );
              })}
          </Grid>
        </DoubleCheckModal>
      )}

      {/* {alreadyAssigned.open && (
        <MuiModal
          size="xs"
          open={alreadyAssigned.open}
          close={() =>
            setAlreadyAssigned({
              open: false,
              services: [],
            })
          }
          isdelete={setIsConfirm}
        >
          <Typography align="center"> Following services are already assigned to patients :- </Typography>
          <Grid container>
            {alreadyAssigned?.services.length > 0 &&
              alreadyAssigned?.services?.map((service) => {
                return (
                  <Grid item xs={6}>
                    <Typography align="center">service Code : {service?.code}</Typography>
                  </Grid>
                );
              })}
          </Grid>
        </MuiModal>
      )} */}
    </>
  );
};

export default AllServices;
