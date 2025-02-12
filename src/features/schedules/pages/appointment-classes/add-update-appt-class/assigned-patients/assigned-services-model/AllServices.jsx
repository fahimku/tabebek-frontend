import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Button, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';

import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetClassification } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import { ClassApptServices } from '../../../config/ApptClassApi';
import i18n from 'src/i18n/i18n';
import {
  handleAddGlobalServices,
  handleAddPatientServices,
  handleOpenServiceModel,
  handleSinglePatientObj,
  removeServicesFromUsers,
} from '../../../config/ApptClassSlice';
import MuiModal from 'src/components/ui/MuiModal';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';
import ConfirmDialog from './ConfirmDialog';
import { toast } from 'react-toastify';
import { fNumber } from 'src/utils/formatNumber';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const AllServices = () => {
  const [list, setList] = useState([]);
  const [Classff, setClassff] = useState([]);
  const [subClassff, setSubClassff] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [alreadyAssigned, setAlreadyAssigned] = useState({ open: false, services: [] });

  const dispatch = useDispatch();
  const { clsServicesApiCallingObj, globalServiceList, singlePatientObj, assignPatientJson, isOpenServiceModel } =
    useSelector(({ ApptClassSlice }) => ApptClassSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  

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
    buId: logedinBusinessunitList[0]?.id,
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
    dispatch(GetClassification(logedinBusinessunitList[0]?.id))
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
      const matchingService = globalServiceList.find((service) => service?.id === assignedService?.id);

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
    } else {
      data =
        data.length > 0 &&
        data.filter((value) => {
          const serviceExists = globalServiceList.some((globalService) => globalService?.id === value?.id);

          if (serviceExists) {
            toast.warn(`Service :- ${value.id} is already exists in global services !`);
          } else {
            return value;
          }
        });
    }

    if (data.length > 0) {
      dispatch(
        handleAddPatientServices({
          pId: singlePatientObj?.patientData?.id,
          data,
        })
      );
      dispatch(
        handleOpenServiceModel({
          open: true,
          isForGlobal: false,
        })
      );
      // dispatch(handleSinglePatientObj(null));
    }
  };

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => `SER - ${row?.code}` || '-',
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   width: '10%',
    //   selector: (row) => row?.nphies_code || '-',
    // },
    {
      name: 'Desc.',
      sortable: false,
      grow: '3',
      selector: (row) => row?.english_description || '',
      //  row[i18n.dir() !== 'ltr' ? 'english_description' : 'arabic_description']
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: 'Dis. Amt.',
      sortable: false,
      width: '10%',
      selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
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

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const contextActions = useMemo(
    () => (
      <Button
        variant="outlined"
        onClick={() => {
          handleAddData();
          if (alreadyAssigned.open) {
            dispatch(
              handleOpenServiceModel({
                open: false,
                isForGlobal: false,
              })
            );
          }
        }}
        sx={{ textTransform: 'none', mr: '.5rem' }}
      >
        Assign All ({selectedRows.length || 0})
      </Button>
    ),
    [selectedRows]
  );

  return (
    <>
      <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit()}>
        <Grid item xs={12} md={4}>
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
        <Grid item xs={12} md={4}>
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
        <Grid item xs={12} md={4}>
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
      <DataTable
        title={' '}
        columns={tableColumns}
        data={filteredData}
        pagination
        paginationComponent={DataTablePagination}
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
        <ConfirmDialog
          open={alreadyAssigned.open}
          data={alreadyAssigned?.services}
          onOkay={() => {
            const data = alreadyAssigned?.services;

            dispatch(removeServicesFromUsers({ data }));

            dispatch(
              handleAddGlobalServices({
                data: (selectedRows.length > 0 && selectedRows) || alreadyAssigned?.services,
              })
            );
            setAlreadyAssigned({
              open: false,
              services: [],
            });
          }}
          onCancel={() => {
            setAlreadyAssigned({
              open: false,
              services: [],
            });
          }}
          close={() =>
            setAlreadyAssigned({
              open: false,
              services: [],
            })
          }
        />
      )}
    </>
  );
};

export default AllServices;
