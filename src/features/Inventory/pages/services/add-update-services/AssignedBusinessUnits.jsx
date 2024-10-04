import { Box, Grid, IconButton, MenuItem, Typography,Table, TableBody, TableCell,TableHead, TableContainer, TableRow, Paper } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { StyledDataTable, TableInputWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import {
  AssignServicesToBranch,
  BusinessUnitTax,
  DeleteAssignServicesToBranch,
  GetAssignServicesToBranch,
  labInvestigationDeleteServices,
  labInvestigationServicesListBranch,
  SubClassificationBranchWise,
  ViewSingleService,
  ViewSingleSharedService,
} from '../config/ServicesApi';
import { useParams } from 'react-router-dom';
import { getDiscountAmount, getDiscountPercent, getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiModal from 'src/components/ui/MuiModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import { KeyboardArrowUp,KeyboardArrowDown } from '@mui/icons-material';

const BranchSelect = ({ row, index, branchList, handleData, data }) => {
  const [search, setSearch] = useState('');
  const [newList, setNewList] = useState([]);

  const handleOpen = () => {
    var list = [];
    branchList?.map((item) => {
      const findone = data?.find((i) => i?.business_unit_information?.id === item?.id);
      if (findone?.business_unit_information?.id) {
        if (findone?.business_unit_information?.id !== row?.business_unit_information?.id) {
          list.push({
            ...item,
            status: true,
          });
        } else {
          list.push({
            ...item,
            status: false,
          });
        }
      } else {
        list.push({
          ...item,
          status: false,
        });
      }
    });
    setNewList(list);
  };

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={newList || []}
        getOptionDisabled={(option) => option?.status || false}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.business_unit_information}
        changehandler={(newValue) =>
          handleData({
            check: 'bu',
            newValue,
            index,
          })
        }
        onOpen={() => handleOpen()}
      />
    </Box>
  );
};

const TaxSelect = ({ row, index, handleData, taxList }) => {
  const [search, setSearch] = useState('');

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={taxList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.description || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.tax_information}
        changehandler={(newValue) =>
          handleData({
            check: 'tax',
            newValue,
            index,
          })
        }
      />
    </Box>
  );
};

const AssignedBusinessUnits = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleService, isServiceClone } = useSelector((state) => state.ServiceSlice);

  const [data, setData] = useState([]);
  const [branchList, setbranchList] = useState([]);
  const [taxList, setTaxList] = useState([]);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  const [showServiceInvestigation, setShowServiceInvestigation] = useState(false);
  const [serviceInvestigationList, setServiceInvestigationList] = useState([]);
  const [openInvDelete, setOpenInvDelete] = useState(false);
  const [isInvConfirm, setIsInvConfirm] = useState(false);
  const [selectedInvItem, setSelectedInvItem] = useState();
  const [flattenedData, setFlattenedData] = useState([]);

  const [expandedRow, setExpandedRow] = useState(null);

  // Toggle function to expand/collapse a row
  const handleRowExpand = (index) => {
    setExpandedRow(expandedRow === index ? null : index);
  };

  var findTax = null;
  var findBusinessUnit = null;

  let isDataFetched = false;
  useEffect(() => {  
    // Ensure singleService and id are available before proceeding
    if (!singleService?.id || !singleService?.sub_classification_id || isDataFetched) return; 

    const fetchData = async () => {
      try {
        // Mark data as fetched to prevent further calls
        isDataFetched = true;

        // Fetch subclassification branch data
        const subclassificationResponse = await dispatch(SubClassificationBranchWise(singleService?.sub_classification_id)).unwrap();
        if (subclassificationResponse?.data?.success) {
          setbranchList(subclassificationResponse?.data?.data);
        }

        // Fetch business unit tax
        const taxResponse = await dispatch(BusinessUnitTax()).unwrap();
        if (taxResponse?.data?.success) {
          setTaxList(taxResponse?.data?.data);
          const findTax = taxResponse?.data?.data?.find((i) => i?.id === singleService?.tax_information?.id);
          
          // Fetch assign services to branch
          const assignedServicesResponse = await dispatch(GetAssignServicesToBranch(id || singleService?.id)).unwrap();
          if (assignedServicesResponse?.data?.success) {
            
            if (singleService?.service_type === "Laboratory") {
              
              if (assignedServicesResponse?.data?.data?.length) {
                findBusinessUnit = assignedServicesResponse?.data?.data?.map(investigation => ({
                  business_unit_information: investigation?.business_unit_information,
                  business_unit_id: investigation?.business_unit_id,
                  service_id: investigation?.service_id
                }));
              }

              // Fetch lab investigation services
              const investigationResponse = await dispatch(labInvestigationServicesListBranch(id || singleService?.id)).unwrap();
              if (investigationResponse?.data?.success) {
                setShowServiceInvestigation(true);
                setServiceInvestigationList(investigationResponse?.data?.data);

                // Flatten data for investigations
                const flattenedData1 = investigationResponse?.data?.data?.reduce((acc, labTest) => {
                  const investigations = labTest.test_investigation.map(investigation => ({
                    ...investigation,
                    lab_test_title: labTest.title,
                    lab_test_id: labTest.lab_test_id,
                  }));
                  return [...acc, ...investigations];
                }, []);
                // setFlattenedData(flattenedData1);

                // Calculate totals
                let totalPrice = 0;
                let totalDiscount = 0;
                let totalNetAmount = 0;
                let totalDiscountAmount = 0;

                investigationResponse?.data?.data.forEach((labTest) => {
                  labTest.test_investigation.forEach((investigation) => {
                    totalPrice += investigation.price;
                    totalDiscount += investigation.discount;
                    totalNetAmount += investigation.net_amount;
                    totalDiscountAmount += investigation.discount_amount;
                  });
                });

                // Set data at once after all calculations
                setData((prevData) => [
                  ...prevData,
                  {
                    price: totalPrice,
                    discount_amount: totalDiscountAmount,
                    net_amount: totalNetAmount,
                    discount: totalDiscount,
                    discount_type: singleService?.discount_type,
                    business_unit_id: findBusinessUnit ? findBusinessUnit[0]?.business_unit_id : undefined,
                    business_unit_information: findBusinessUnit ? findBusinessUnit[0]?.business_unit_information : undefined,
                    tax_information: findTax,
                    service_id: findBusinessUnit ? findBusinessUnit[0]?.service_id : undefined,
                    lab_investigation: flattenedData1
                  },
                ]);
              }
            } else {
              setData(assignedServicesResponse?.data?.data?.length > 0
                ? assignedServicesResponse?.data?.data
                : [{
                    price: singleService?.price,
                    discount: singleService?.discount,
                    discount_amount: singleService?.discount_amount,
                    net_amount: singleService?.net_amount,
                    discount_type: singleService?.discount_type,
                    tax_information: findTax,
                  }]
              );
            }
          }
        }
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    fetchData();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [singleService, id]);

  // useEffect(() => {
  //   // if (id || singleService?.id) {
  //   //   dispatch(ViewSingleService(id || isServiceClone)).then((data) => {});
  //   // }

  //   dispatch(SubClassificationBranchWise(singleService?.sub_classification_id))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         var newdata = data?.data;
  //         // var demoarr = [
  //         //   {
  //         //     id: 75,
  //         //     name: 'pakist jajni iosdf',
  //         //     currency_converter: 3,
  //         //   },
  //         //   {
  //         //     id: 76,
  //         //     name: '123 jajni iosdf',
  //         //     currency_converter: 3,
  //         //   },
  //         //   {
  //         //     id: 78,
  //         //     name: '345fgh iosdf',
  //         //     currency_converter: 3,
  //         //   },
  //         // ];
  //         // demoarr?.map((i) => {
  //         //   newdata.push(i);
  //         // });
  //         setbranchList(newdata);
  //       }
  //     });

  //   dispatch(BusinessUnitTax())
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         setTaxList(data?.data);
  //         findTax = data?.data?.find((i) => i?.id === singleService?.tax_information?.id);
  //       }
  //     });
  //   if (id || singleService?.id) {
  //     dispatch(GetAssignServicesToBranch(id || singleService?.id))
  //       .unwrap()
  //       .then(({ data }) => {
  //         console.log(data,"response");
          
  //         if (data?.success) {   
  //           if (singleService?.service_type === "Laboratory") {
  //             if (data?.data?.length) {
  //               findBusinessUnit = data?.data?.map(investigation => {
  //                return {
  //                  business_unit_information: investigation?.business_unit_information,
  //                  business_unit_id: investigation?.business_unit_id,
  //                };
  //              }); 
  //            }             
  //             dispatch(labInvestigationServicesListBranch(id || singleService?.id))
  //               .unwrap()
  //               .then(({ data }) => {
  //                 if (data?.success) {
  //                   setShowServiceInvestigation(true);
  //                   setServiceInvestigationList(data?.data);                      
  //                   const flattenedData1 = data?.data?.reduce((acc, labTest) => {
  //                     const investigations = labTest.test_investigation.map(investigation => ({
  //                       ...investigation,
  //                       lab_test_title: labTest.title,
  //                       lab_test_id: labTest.lab_test_id,
  //                     }));
  //                     return [...acc, ...investigations];
  //                   }, []);
  //                   setFlattenedData(flattenedData1)  
  //                   // Calculate totals
  //                   let totalPrice = 0;
  //                   let totalDiscount = 0;
  //                   let totalNetAmount = 0;
  //                   let totalDiscountAmount = 0;
        
  //                   data?.data.forEach((labTest) => {
  //                     labTest.test_investigation.forEach((investigation) => {
  //                       totalPrice += investigation.price;
  //                       totalDiscount += investigation.discount;
  //                       totalNetAmount += investigation.net_amount;
  //                       totalDiscountAmount += investigation.discount_amount;
  //                     });
  //                   });
        
  //                   setData((prevData) => [
  //                     ...prevData,
  //                       {
  //                         price: totalPrice,
  //                         discount_amount: totalDiscountAmount,
  //                         net_amount: totalNetAmount,
  //                         discount: totalDiscount,
  //                         discount_type: singleService?.discount_type,
  //                         business_unit_id: findBusinessUnit ? findBusinessUnit[0]?.business_unit_id : undefined,
  //                         business_unit_information: findBusinessUnit ? findBusinessUnit[0]?.business_unit_information : undefined,
  //                         tax_information: findTax,
  //                     },
  //                   ]);
                    
  //                 }
  //               });
  //           }
  //           else {
  //             if (data?.data?.length > 0) {
  //               setData(data?.data);
  //             } else {
  //             setData([
  //               ...data?.data,
  //               {
  //                 // business_unit_information: null,
  //                 price: singleService?.price,
  //                 discount: singleService?.discount,
  //                 discount_amount: singleService?.discount_amount,
  //                 net_amount: singleService?.net_amount,
  //                 discount_type: singleService?.discount_type,
  //                 tax_information: findTax,
  //               },
  //             ]);
  //           }
  //           }
              
            
  //         }
  //       });
  //   }
  // }, []);
  
  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeleteAssignServicesToBranch({
          business_unit_id: selectedItem?.business_unit_id,
          service_id: selectedItem?.service_id,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedItem();
            setIsConfirm(false);
            setOpenDelete(false);
            dispatch(GetAssignServicesToBranch(id || singleService?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (data?.data?.length > 0) {
                  setData(data?.data);
                } else {
                  setData([
                    ...data?.data,
                    {
                      business_unit_information: null,
                      price: singleService?.price,
                      discount: singleService?.discount,
                      discount_amount: singleService?.discount_amount,
                      net_amount: singleService?.net_amount,
                      tax_information: findTax,
                    },
                  ]);
                }
              }
            });
          }
        });
    }
  }, [isConfirm]);  

  useEffect(() => {
    if (isInvConfirm) {
      const removeItem = flattenedData.filter((item, i) => item.id !== selectedInvItem.id);
      setFlattenedData(removeItem);
      
      const lab_investigation = transformData(removeItem);
      var arr = [];
      data?.forEach((i) => {
        arr.push({
          business_unit_id: i?.business_unit_information?.id,
          price: i?.price,
          discount: i?.discount,
          discount_amount: i?.discount_amount,
          net_amount: i?.net_amount,
          tax_id: i?.tax_information?.id,
          discount_type: i?.discount_type || '%',
          lab_investigation: lab_investigation
        });
      });
      const body = {
        service_id: id || singleService?.id,
        branch: arr,
      };
      dispatch(
        labInvestigationDeleteServices({id : selectedInvItem?.investigation_id})
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(AssignServicesToBranch(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedInvItem();
            setIsInvConfirm(false);
            setOpenInvDelete(false);
            // dispatch(GetAssignServicesToBranch(id || singleService?.id))
            // .unwrap()
            // .then(({ data }) => {
            //   if (data?.success) {
            //     if (data?.data?.length > 0) {
            //       setData(data?.data);
            //     } else {
            //       setData([
            //         ...data?.data,
            //         {
            //           business_unit_information: null,
            //           price: singleService?.price,
            //           discount: singleService?.discount,
            //           discount_amount: singleService?.discount_amount,
            //           net_amount: singleService?.net_amount,
            //           tax_information: findTax,
            //         },
            //       ]);
            //     }
            //   }
            // });
          }
        });
          }
        });
      

      // dispatch(
      //   labInvestigationDeleteServices({id : selectedInvItem?.investigation_id})
      // )
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data?.success) {
      //       dispatch(labInvestigationServicesListBranch(id || singleService?.id))
      //       .unwrap()
      //       .then(({ data }) => {
      //         if (data?.success) {
      //           setShowServiceInvestigation(true);
      //           setServiceInvestigationList(data?.data);
      //         }
      //       });
      //       // dispatch(
      //       //   handleServiceSingleInvestigation({
      //       //     check: 'delete',
      //       //     actionId: selectedItem,
      //       //   })
      //       // );
      //       // dispatch(
      //       //   handleServiceSingleInvestigation({
      //       //     check: 'calc',
      //       //     discAmt: false,
      //       //   })
      //       // );
      //       setSelectedInvItem();
      //       setIsInvConfirm(false);
      //       setOpenInvDelete(false);
      //     }
      //   });
    }
  }, [isInvConfirm]);

  const handledisc = (row, index, newValue) => {
    if (Number(newValue) <= singleService?.max_discount) {
      handleData({ check: 'discount', newValue, index });
    } else {
      handleData({ check: 'discount', newValue: singleService?.max_discount, index });
    }
  };
  const handlediscAmt = (row, index, newValue) => {
    if (Number(newValue) <= singleService?.max_discount_amount) {
      handleData({ check: 'disc_amt', newValue, index });
    } else {
      handleData({ check: 'disc_amt', newValue: singleService?.max_discount_amount, index });
    }
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handledisc(row, index, newValue);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handlediscAmt(row, index, newValue);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (row, newValue, index) => {
    handleData({ check: 'discType', newValue, index });
    if (newValue === '%') {
      handleData({ check: 'discount', newValue: row?.discount, index });
    } else {
      handleData({ check: 'disc_amt', newValue: row?.discount_amount, index });
    }
  };

  const handleData = useCallback(
    (payload) => {
      const arr = [...data];
      switch (payload?.check) {
        case 'bu':
          arr[payload?.index].business_unit_information = payload?.newValue;
          break;
        case 'price':
          arr[payload?.index].price = payload?.newValue;
          var newDiscountAmt = getDiscountAmount(arr[payload?.index].discount, 1, payload?.newValue);
          arr[payload?.index].discount_amount = newDiscountAmt;
          // qty 1 that's why directly
          var gAmt = Number(payload?.newValue) - newDiscountAmt;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'discount':
          arr[payload?.index].discount = payload?.newValue;
          var newDiscountAmt = getDiscountAmount(payload?.newValue, 1, arr[payload?.index].price);
          arr[payload?.index].discount_amount = newDiscountAmt;
          // qty 1 that's why directly
          var gAmt = arr[payload?.index].price - newDiscountAmt;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'disc_amt':
          arr[payload?.index].discount_amount = payload?.newValue;
          const newDiscount = getDiscountPercent(payload?.newValue, 1, arr[payload?.index].price);
          arr[payload?.index].discount = newDiscount;
          // qty 1 that's why directly
          var gAmt = arr[payload?.index].price - payload?.newValue;
          arr[payload?.index].net_amount = gAmt;
          break;
        case 'tax':
          arr[payload?.index].tax_information = payload?.newValue;
          break;
        case 'discType':
          arr[payload?.index].discount_type = payload?.newValue;
          break;
        default:
        // code block
      }
      setData(arr);
    },
    [data]
  );

  const handleDeleteRow = (row) => {
    // var newArr = data.filter((_, i) => i !== index);
    // setData(newArr);
    setSelectedItem(row)
    setOpenDelete(true);
  };

  const handleInvDeleteRow = (row) => {
    // var newArr = data.filter((_, i) => i !== index);
    // setData(newArr);
    setSelectedInvItem(row)
    setOpenInvDelete(true);
  };

  const tableColums = [
    // Toggle button to open/close lab_investigation details
  {
    name: 'Expand',
    cell: (row, index) => (
      <IconButton onClick={() => handleRowExpand(index)}>
        {expandedRow === index ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
      </IconButton>
    ),
    button: true,
  },
    {
      name: 'Branch',
      sortable: false,
      minWidth: '200px',
      cell: (row, index) => (
        <BranchSelect row={row} index={index} branchList={branchList} handleData={handleData} data={data} />
      ),
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.price}
          disabled={showServiceInvestigation ? true : false}
          changehandler={(newValue) => {
            // if (Number(newValue) < singleService?.price) {
            handleData({ check: 'price', newValue, index });
            // } else {
            //   handleData({ check: 'price', newValue: singleService?.price, index });
            // }
          }}
        />
      ),
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={false}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={showServiceInvestigation ? true : false}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                label=""
                disabled={showServiceInvestigation ? true : false}
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(row, newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          )}
        </TableInputWrapper>
      ),
      conditionalCellStyles: [
        {
          when: (row) => row?.discount >= 0 || !row?.discount,
          style: {
            padding: '0',
            minWidth: '12rem',
          },
        },
      ],
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || '-',
    },
    {
      name: 'Tax',
      sortable: false,
      // minWidth: '20%',
      cell: (row, index) => <TaxSelect row={row} index={index} taxList={taxList} handleData={handleData} />,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton 
        disabled={row?.business_unit_id ? false : true}
        onClick={() => handleDeleteRow(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddMore = () => {
    var lastObj = data[data?.length - 1];
    // var findTax = taxList?.find((i) => i?.id === singleService?.tax_information?.id);
    // console.log(findTax);
    if (
      lastObj?.business_unit_information?.id &&
      // !lastObj?.price &&
      // !lastObj?.discount &&
      // !lastObj?.discount_amount &&
      // !lastObj?.net_amount &&
      lastObj?.tax_information?.id
    ) {
      setData([
        ...data,
        {
          business_unit_information: null,
          price: singleService?.price,
          discount: singleService?.discount,
          discount_amount: singleService?.discount_amount,
          net_amount: singleService?.net_amount,
          tax_information: findTax,
        },
      ]);
    } else {
      if (data?.length === 0) {
        setData([
          ...data,
          {
            business_unit_information: null,
            price: singleService?.price,
            discount: singleService?.discount,
            discount_amount: singleService?.discount_amount,
            net_amount: singleService?.net_amount,
            tax_information: findTax,
          },
        ]);
      } else {
        toast.warn('Please fill previous data first.');
      }
    }
  };

  const transformData = (data) => {    
    const groupedData = data.reduce((acc, currentItem) => {      
      const { lab_test_id, id, investigation_id, price, discount_type, discount, discount_amount, net_amount } = currentItem;
      
      const existingLabTest = acc.find(item => item.lab_test_id === lab_test_id);
      
      const investigationData = {
        service_investigate_id: id,
        investigation_id : investigation_id,
        price: Number(price),
        discount_type : discount_type || "%",
        discount : Number(discount) || 0,
        discount_amount : Number(discount_amount) || 0,
        net_amount: net_amount ? getFixedAmount(net_amount) : 0,
      };
  
      if (existingLabTest) {
        existingLabTest.test_investigation.push(investigationData);
      } else {
        acc.push({
          lab_test_id,
          test_investigation: [investigationData]
        });
      }
  
      return acc;
    }, []);
  
    return groupedData;
  };

  const handleSave = () => {    
    // const lab_investigation = transformData(flattenedData);
    var lastObj = data[data?.length - 1];
    if (
      lastObj?.business_unit_information?.id &&
      // !lastObj?.price &&
      // !lastObj?.discount &&
      // !lastObj?.discount_amount &&
      // !lastObj?.net_amount &&
      lastObj?.tax_information?.id
    ) {
      var arr = [];
      data?.forEach((i) => {
        arr.push({
          business_unit_id: i?.business_unit_information?.id,
          price: Number(i?.price),
          discount: Number(i?.discount),
          discount_amount: Number(i?.discount_amount),
          net_amount: Number(i?.net_amount),
          tax_id: i?.tax_information?.id,
          discount_type: i?.discount_type || '%',
          lab_investigation: transformData(i.lab_investigation)
        });
      });
      const body = {
        service_id: id || singleService?.id,
        branch: arr,
      };      
      dispatch(AssignServicesToBranch(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSelectedItem();
            setIsConfirm(false);
            setOpenDelete(false);
            dispatch(GetAssignServicesToBranch(id || singleService?.id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (data?.data?.length > 0) {
                  setData(data?.data);
                } else {
                  setData([
                    ...data?.data,
                    {
                      // business_unit_information: null,
                      price: singleService?.price,
                      discount: singleService?.discount,
                      discount_amount: singleService?.discount_amount,
                      net_amount: singleService?.net_amount,
                      tax_information: findTax,
                    },
                  ]);
                }
              }
            });
          }
        });
    } else {
      toast.warn('Please fill data first.');
    }
  };  

  const GroupedTable = ({ data, columns }) => {
    console.log(data,"group");
    
    let lastLabTestTitle = null;
    const isEmpty = data?.length === 0;
  
    if (isEmpty) {
      return null;
    }
  
    return (
      <TableContainer component={Paper}>
        <Table stickyHeader>
            
          <TableBody>
            {data?.map((row, rowIndex) => {
              const isNewSection = row.lab_test_title !== lastLabTestTitle;
              lastLabTestTitle = row.lab_test_title;
  
              return (
                <React.Fragment key={row?.id}>
                  {isNewSection && (
                    <>
                    <TableRow>
                      <TableCell colSpan={columns?.length} style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5' }}>
                        {row?.lab_test_title}
                      </TableCell>
                    </TableRow>
                    <TableRow>
                    {columns?.map((column, index) => (
                      <TableCell style={{ fontWeight: 'bold', backgroundColor: '#f5f5f5', width: "20%" }} key={index}>
                        {column.name}
                      </TableCell>
                    ))}
                  </TableRow>
                  </>
                  )}
                  <TableRow>
                    {columns?.map((column, colIndex) => (
                      <TableCell key={colIndex}>
                        {column?.cell ? column?.cell(row) : column?.selector(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                </React.Fragment>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };
  const handleInvPrice = useCallback(
    (payload) => {
      // Copy the original data
      let updatedData = [...data];
      let totalPrice = 0;
      let totalDiscount = 0;
      let totalNetAmount = 0;
      let totalDiscountAmount = 0;
  
      // Find the relevant row to update based on the payload check
      updatedData[0].lab_investigation = updatedData[0].lab_investigation.map((investigation) => {
        if (investigation.id === payload.row.id) {
          switch (payload?.check) {
            case 'price':
              investigation.price = Number(payload?.newValue);
              investigation.discount_amount = (investigation.discount / 100) * investigation.price;
              investigation.net_amount = investigation.price - investigation.discount_amount;
              break;
            case 'discount':
              investigation.discount = Number(payload?.newValue);
              investigation.discount_amount = (investigation.discount / 100) * investigation.price;
              investigation.net_amount = investigation.price - investigation.discount_amount;
              break;
            case 'discType':
              investigation.discount_type = payload.newValue;
              investigation.discount_amount = investigation.discount_type === '%' ?
                (investigation.discount / 100) * investigation.price :
                investigation.discount;
              investigation.net_amount = investigation.price - investigation.discount_amount;
              break;
            default:
              break;
          }
        }
        return investigation;
      });
  
      // Recalculate totals
      updatedData[0].lab_investigation.forEach((investigation) => {
        totalPrice += investigation.price;
        totalDiscount += investigation.discount;
        totalDiscountAmount += investigation.discount_amount;
        totalNetAmount += investigation.net_amount;
      });
  
      // Update the main data object with new totals
      updatedData[0] = {
        ...updatedData[0],
        price: totalPrice,
        discount: totalDiscount,
        discount_amount: totalDiscountAmount,
        net_amount: parseFloat(totalNetAmount?.toFixed(2)),
      };
  
      // Update the state with new data
      setData(updatedData);
    },
    [data]
  );
  
  // const handleInvPrice = useCallback(
  //   (payload) => {
  //     let arr = [...flattenedData];
  //     let totalPrice = 0;
  //     let totalDiscount = 0;
  //     let totalNetAmount = 0;
  //     let totalDiscountAmount = 0;
  
  //     switch (payload?.check) {
  //       case 'price':
  //         const indexp = arr.findIndex((item) => item.id === payload.row.id);
  //         if (indexp !== -1) {
  //           arr[indexp].price = Number(payload?.newValue);
  //           arr[indexp].discount_amount =
  //             (arr[indexp].discount / 100) * arr[indexp].price;
  //           arr[indexp].net_amount =
  //             arr[indexp].price - arr[indexp].discount_amount;
  //         }
  //         break;
  //       case 'discount':
  //         const indexd = arr.findIndex((item) => item.id === payload.row.id);
  //         if (indexd !== -1) {
  //           arr[indexd].discount = Number(payload?.newValue);
  //           arr[indexd].discount_amount =
  //             (arr[indexd].discount / 100) * arr[indexd].price;
  //           arr[indexd].net_amount =
  //             arr[indexd].price - arr[indexd].discount_amount;
  //         }
  //         break;
  //       case 'discType':
  //         const indexdt = arr.findIndex((item) => item.id === payload.row.id);
  //         if (indexdt !== -1) {
  //           arr[indexdt].discount_type = payload.newValue;
  //           arr[indexdt].discount_amount =
  //             arr[indexdt].discount_type === '%'
  //               ? (arr[indexdt].discount / 100) * arr[indexdt].price
  //               : arr[indexdt].discount;
  //           arr[indexdt].net_amount =
  //             arr[indexdt].price - arr[indexdt].discount_amount;
  //         }
  //         break;
  //       default:
  //       // code block
  //     }
        
  //     arr.forEach((investigation) => {
  //       totalPrice += investigation.price;
  //       totalDiscount += investigation.discount;
  //       totalDiscountAmount += investigation.discount_amount;
  //       totalNetAmount += investigation.net_amount;
  //     });
  
  //     const updatedData = data.map((item, idx) =>
  //       idx === 0
  //         ? {
  //             ...item,
  //             price: totalPrice,
  //             discount: totalDiscount,
  //             discount_amount: totalDiscountAmount,
  //             net_amount: parseFloat(totalNetAmount?.toFixed(2)),
  //           }
  //         : item
  //     );
  
  //     setData(updatedData);
  //     setFlattenedData(arr);
  //   },
  //   [data, flattenedData]
  // );
  
  // const investigationTableColums = [
  //   {
  //     name: 'Code',
  //     sortable: false,
  //     selector: (row) => `INV - ${row?.code}` || '',
  //   },
  //   {
  //     name: 'Name',
  //     sortable: false,
  //     cell: (row) => <CustomTableCell value={row?.title || ''} />,
  //     selector: (row) => row?.title || '-',
  //   },
  //   {
  //     name: 'Price',
  //     sortable: false,
  //     cell: (row, index) => (
  //       <MuiTextField
  //         label=""
  //         type="number"
  //         // disabled={true}
  //         inputValue={row?.price}
  //         changehandler={(newValue) => handleInvPrice({ check: 'price', newValue, row })}
  //       />
  //     ),
  //   },
  //   {
  //     name: t('discount'),
  //     sortable: false,
  //     omit: false,
  //     selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
  //     cell: (row, index) => (
  //       <TableInputWrapper isStyle={false}>
  //         <MuiTextField
  //           inputValue={Number(
  //             getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
  //           ).toString()}
  //           type="number"
  //           disabled={false}
  //           // changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
  //           changehandler={(newValue) => handleInvPrice({ check: 'discount', newValue, row })}
  //         />
  //           <Box className="discDropDown">
  //             <MuiSelect
  //               label=""
  //               name="discountType"
  //               value={row?.discount_type || '%'}
  //               // changeHandler={(newValue) => handleDiscType(newValue, index, row)}
  //               changeHandler={(newValue) => handleInvPrice({ check: 'discType', newValue, row })}
  //             >
  //               {['%', 'AMT'].map((option) => (
  //                 <MenuItem key={option} value={option}>
  //                   {option}
  //                 </MenuItem>
  //               ))}
  //             </MuiSelect>
  //           </Box>
  //       </TableInputWrapper>
  //     ),
  //     conditionalCellStyles: [
  //       {
  //         when: (row) => row?.discount >= 0 || !row?.discount,
  //         style: {
  //           padding: '0',
  //           minWidth: '12rem',
  //         },
  //       },
  //     ],
  //   },
  //   {
  //     name: 'Net Amt.',
  //     sortable: false,
  //     selector: (row) => getFixedAmount(row?.net_amount || 0) || 0,
  //   },
  //   {
  //     name: 'Action',
  //     cell: (row) => (
  //       <IconButton onClick={() => handleInvDeleteRow(row)}>
  //         <DeleteIcon />
  //       </IconButton>
  //     ),
  //     allowOverflow: true,
  //     button: true,
  //   },
  // ];  
  
  // const ExpandedComponent = React.memo(({ data }) => (
  //   <div style={{ padding: '10px 0px' }}>
  //     {showServiceInvestigation &&
  //       <Grid item xs={12}>
  //         <GroupedTable data={data?.lab_investigation} columns={investigationTableColums} />
  //       </Grid>
  //     }
  //   </div>
  // ));

  console.log(data,"data");
  const handleInvestigationChange = (row, investigation, field, value) => {
    const updatedData = data.map(item => {
      if (item === row) {
        // Update the individual lab investigation
        const updatedInvestigations = item.lab_investigation.map(inv => {
          if (inv === investigation) {
            const newPrice = field === 'price' ? value : inv.price;
            const newDiscount = field === 'discount' ? value : inv.discount;
            const newDiscountType = field === 'discType' ? value : inv.discount_type;
            
            // Calculate discount_amount based on discount type
            let newDiscountAmount;
            if (newDiscountType === '%') {
              newDiscountAmount = (newDiscount / 100) * newPrice;
            } else if (newDiscountType === 'AMT') {
              newDiscountAmount = newDiscount;
            }
  
            const newNetAmount = newPrice - newDiscountAmount;
  
            return {
              ...inv,
              [field]: value,
              discount_type: newDiscountType,
              discount_amount: newDiscountAmount,
              net_amount: newNetAmount,
            };
          }
          return inv;
        });
  
        // Calculate new totals for the row
        const totalPrice = updatedInvestigations.reduce((sum, inv) => sum + Number(inv.price), 0);
        const totalDiscount = updatedInvestigations.reduce((sum, inv) => sum + Number(inv.discount), 0);
        const totalDiscountAmount = updatedInvestigations.reduce((sum, inv) => sum + inv.discount_amount, 0);
        const totalNetAmount = updatedInvestigations.reduce((sum, inv) => sum + inv.net_amount, 0);
  
        // Return updated row with new totals
        return {
          ...item,
          lab_investigation: updatedInvestigations,
          price: totalPrice,
          discount: totalDiscount,
          discount_amount: totalDiscountAmount,
          net_amount: parseFloat(totalNetAmount.toFixed(2)),
        };
      }
      return item;
    });
  
    setData(updatedData); // Update the data state with the new totals
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Box sx={inputStyle}>
               <DataTable
                  title=""
                  columns={tableColums}
                  data={data}
                  direction="auto"
                  responsive
                  subHeaderAlign="right"
                  subHeaderWrap
                  fixedHeader
                  highlightOnHover
                  pointerOnHover
                  customStyles={customStyles}
                />
                {data?.map((row, index) => (
                  expandedRow === index && (
                  <div key={index} style={{ padding: '10px' }}>
                    {/* Table for Lab Investigations */}
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Code</TableCell>
                          <TableCell>Title</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Discount</TableCell>
                          <TableCell>Net Amt.</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {row?.lab_investigation.map((investigation) => (
                          <TableRow key={investigation.id}>
                            <TableCell>{`INVG-${investigation.code}`}</TableCell>
                            <TableCell style={{ width: '15rem' }}>{investigation.title}</TableCell>
                            <TableCell style={{ width: '15rem' }}>
                              <MuiTextField
                                label="Price"
                                type="number"
                                inputValue={investigation.price}
                                changehandler={(newValue) =>
                                  handleInvestigationChange(row, investigation, "price", newValue)
                                }
                              />
                            </TableCell>
                            <TableCell style={{ width: '12rem' }}>
                              <TableInputWrapper isStyle={false}>
                                <MuiTextField
                                  inputValue={Number(
                                    getFixedAmount(investigation?.discount_type === '%' ? investigation?.discount : investigation?.discount_amount)
                                  ).toString()}
                                  type="number"
                                  disabled={false}
                                  changehandler={(newValue) => handleInvestigationChange(row, investigation, "discount", newValue)}
                                />
                                  <Box className="discDropDown">
                                    <MuiSelect
                                      label=""
                                      name="discountType"
                                      value={investigation?.discount_type || '%'}
                                      changeHandler={(newValue) => handleInvestigationChange(row, investigation, 'discType', newValue)}
                                    >
                                      {['%', 'AMT'].map((option) => (
                                        <MenuItem key={option} value={option}>
                                          {option}
                                        </MenuItem>
                                      ))}
                                    </MuiSelect>
                                  </Box>
                              </TableInputWrapper>
                            </TableCell>
                            <TableCell style={{ width: '12rem' }}>{getFixedAmount(investigation?.net_amount || 0) || 0}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                  )
                ))}
            </Box>
          </Grid>
          <Grid item xs={12}>
            {data?.length < branchList?.length && (
              <MuiSubmitBtn
                variant="text"
                textSize="1rem"
                marginLeft="0px"
                width="8rem"
                type="button"
                startIcon={<AddIcon />}
                text={t('Add More')}
                onClick={() => handleAddMore()}
              />
            )}
          </Grid>
        
        </Grid>
        <Grid item xs={12} textAlign="right">
            {/* <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              width="8rem"
              type="button"
              startIcon={<AddIcon />}
              text={t('Refresh')}
              onClick={() => handleAddMore()}
            /> */}
            <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              type="button"
              text={t('Save')}
              onClick={() => handleSave()}
            />
        </Grid>
      </Box>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {openInvDelete && (
        <MuiModal size="xs" open={openInvDelete} close={() => setOpenInvDelete(false)} isdelete={setIsInvConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AssignedBusinessUnits;

export const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};

// {
//   name: 'Discount',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount}
//       changehandler={(newValue) => handledisc(row, index, newValue)}
//     />
//   ),
// },
// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount_amount}
//       changehandler={(newValue) => handlediscAmt(row, index, newValue)}
//     />
//   ),
// },
