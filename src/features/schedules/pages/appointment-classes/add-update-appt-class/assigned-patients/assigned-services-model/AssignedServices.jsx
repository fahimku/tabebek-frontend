import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Button, Grid, IconButton } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
// import { ApptAssignedServices } from '../../../../config/AppointmentApi';
// import { handleBillPackageService, handleConsentApiCall } from '../../../../config/AppointmentSlice';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { ClassAssignedServices } from '../../../config/ApptClassApi';
import {
  handleAddGlobalServices,
  handleAddPatientServices,
  handleOpenServiceModel,
  handleSinglePatientObj,
  removeServicesFromUsers,
} from '../../../config/ApptClassSlice';
import { toast } from 'react-toastify';
import i18n from 'src/i18n/i18n';
import ConfirmDialog from './ConfirmDialog';
import { fNumber } from 'src/utils/formatNumber';

const AssignedServices = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { clsServicesApiCallingObj, globalServiceList, singlePatientObj, assignPatientJson, isOpenServiceModel } =
    useSelector(({ ApptClassSlice }) => ApptClassSlice);

  const [list, setList] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [alreadyAssigned, setAlreadyAssigned] = useState({ open: false, services: [] });

  // console.log('clsServicesApiCallingObj', clsServicesApiCallingObj);

  const body = {
    specialty_id: clsServicesApiCallingObj?.specialty_id,
    sub_specialty_id: clsServicesApiCallingObj?.sub_speciality_id,
    practitioner_id: clsServicesApiCallingObj?.practitioner_id,
    // unique_id: aptUniqueId,
  };

  const fetchList = () => {
    if (clsServicesApiCallingObj?.practitioner_id) {
      dispatch(ClassAssignedServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setList(data?.data);
            setFilteredData(data?.data); // Initialize filteredData with the full data
            setValue('search', '');
          }
        });
    }
  };
  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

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

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      width: '10%',
      selector: (row) => row?.code || '-',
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
      width: '30%',
      selector: (row) => row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '',
    },
    {
      name: 'Price',
      sortable: false,
      width: '10%',
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      width: '10%',
      selector: (row) => fNumber(row?.discount_amount) || 0,
    },
    {
      name: 'Net Amt,',
      sortable: false,
      width: '10%',
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleAddData([row])}>
          <AddBoxIcon />
        </IconButton>
      ),
      width: '10%',
      allowOverflow: true,
      button: true,
    },
  ];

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

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12}>
        <MuiTextField
          name="search"
          label={t('Search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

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
      {filters}
      <DataTable
        title={' '}
        columns={tableColums}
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

            dispatch(
              handleOpenServiceModel({
                open: false,
                isForGlobal: false,
              })
            );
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

export default AssignedServices;
