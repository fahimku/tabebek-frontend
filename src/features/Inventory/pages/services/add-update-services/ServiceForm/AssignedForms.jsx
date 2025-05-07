// import { Box, Grid, IconButton } from '@mui/material';
// import React, { useCallback, useEffect, useState } from 'react';
// import { StyledDataTable, boxWrapper } from 'src/services/shared/sharedStyle';
// import DeleteIcon from '@mui/icons-material/Delete';
// import { useDispatch } from 'react-redux';
// import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
// import MuiTextField from 'src/components/form/MuiTextField';
// import { useSelector } from 'react-redux';
// import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import AddIcon from '@mui/icons-material/Add';
// import { t } from 'i18next';
// import { AssignServicesToConsentForms, GetAssignServicesToConsentForms, GetServiceTemplateNote, ViewGlobalTemplateNote } from '../config/ServicesApi';
// import { useParams } from 'react-router-dom';
// import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';
// import { toast } from 'react-toastify';
// // import { GetActiveConsentForms } from 'src/features/forms/pages/consent-forms-templates/config/ConsentFormsApi';

// // const ConsentSelect = ({ row, index, consentsList, handleData, data }) => {
// //   const [search, setSearch] = useState('');
// //   const [newList, setNewList] = useState([]);

// //   const handleOpen = () => {
// //     var list = [];
// //     consentsList?.map((item) => {
// //       const findone = data?.find((i) => i?.consent_form_info?.id === item?.id);
// //       if (findone?.consent_form_info?.id) {
// //         if (findone?.consent_form_info?.id !== row?.consent_form_info?.id) {
// //           list.push({
// //             ...item,
// //             status: true,
// //           });
// //         } else {
// //           list.push({
// //             ...item,
// //             status: false,
// //           });
// //         }
// //       } else {
// //         list.push({
// //           ...item,
// //           status: false,
// //         });
// //       }
// //     });
// //     setNewList(list);
// //   };

// //   return (
// //     <Box sx={inputStyle}>
// //       <MuiAutoComplete
// //         label=""
// //         disableClearable={true}
// //         list={newList || []}
// //         getOptionDisabled={(option) => option?.status || false}
// //         isOptionEqualToValue={(option, value) => option?.id === value?.id}
// //         getOptionLabel={(option) => option?.content?.name || ''}
// //         inputValue={search}
// //         onInputChange={(newValue) => setSearch(newValue)}
// //         value={row?.consent_form_info}
// //         changehandler={(newValue) =>
// //           handleData({
// //             check: 'consent_name',
// //             newValue,
// //             index,
// //           })
// //         }
// //         onOpen={() => handleOpen()}
// //       />
// //     </Box>
// //   );
// // };

// const AssignedForms = () => {
//   const dispatch = useDispatch();
//   const { id } = useParams();
//   const { singleService, serviceTemplateNoteList } = useSelector((state) => state.ServiceSlice);

//   const [data, setData] = useState([]);
//   // const [serviceTemplateList, setServiceTemplateList] = useState([]);

//   useEffect(() => {
//     dispatch(
//       GetServiceTemplateNote({id})
//       // GetServiceTemplateNote({
//       //   start_point: 0,
//       //   limit: 1000,
//       //   search: '',
//       //   template_type: '',
//       // })
//     )
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           // setServiceTemplateList(data?.data);
//         }
//       });

//     // if (id || singleService?.id) {
//     //   dispatch(GetAssignServicesToConsentForms(id || singleService?.id))
//     //     .unwrap()
//     //     .then(({ data }) => {
//     //       if (data?.success) {
//     //         if (data?.data?.length > 0) {
//     //           var newArr = [];
//     //           data?.data?.map((i) => {
//     //             const csInfo = JSON.parse(i?.content || null);
//     //             newArr.push({
//     //               consent_form_info: {
//     //                 id: i?.consent_form_id,
//     //                 content: csInfo,
//     //               },
//     //             });
//     //           });
//     //           setData(newArr);
//     //         } else {
//     //           setData([
//     //             ...data?.data,
//     //             {
//     //               consent_form_info: null,
//     //             },
//     //           ]);
//     //         }
//     //       }
//     //     });
//     // }
//   }, []);

//   const handleData = useCallback(
//     (payload) => {
//       const arr = [...data];
//       switch (payload?.check) {
//         case 'consent_name':
//           arr[payload?.index].consent_form_info = payload?.newValue;
//           break;
//         default:
//         // code block
//       }
//       setData(arr);
//     },
//     [data]
//   );

//   const handleDeleteRow = (index) => {
//     var newArr = data?.filter((_, i) => i !== index);
//     setData(newArr);
//   };

//   const tableColums = [
//     {
//       name: t('name'),
//       sortable: false,
//       minWidth: '30%',
//       cell: (row, index) => (
//         <ConsentSelect row={row} index={index} consentsList={consentsList} handleData={handleData} data={data} />
//       ),
//       selector: (row) => row?.consent_form_info?.content?.name || '-',
//     },
//     {
//       name: t('discription'),
//       sortable: false,
//       selector: (row) => row?.consent_form_info?.content?.description || '-',
//     },
//     {
//       name: t('action'),
//       cell: (_, index) => (
//         <IconButton onClick={() => handleDeleteRow(index)}>
//           <DeleteIcon />
//         </IconButton>
//       ),
//       allowOverflow: true,
//       button: true,
//     },
//   ];

//   const handleAddMore = () => {
//     var lastObj = data[data?.length - 1];
//     if (lastObj?.consent_form_info?.id) {
//       setData([
//         ...data,
//         {
//           consent_form_info: null,
//         },
//       ]);
//     } else {
//       if (data?.length === 0) {
//         setData([
//           ...data,
//           {
//             consent_form_info: null,
//           },
//         ]);
//       } else toast.warn('Please fill previous data first.');
//     }
//   };

//   const handleSave = () => {
//     var lastObj = data[data?.length - 1];
//     if (lastObj?.consent_form_info?.id) {
//       console.log(data);
//       var arr = [];
//       data?.forEach((i) => {
//         arr.push({
//           consent_form_id: i?.consent_form_info?.id,
//         });
//       });
//       const body = {
//         service_id: id || singleService?.id,
//         consent_form: arr,
//       };
//       dispatch(AssignServicesToConsentForms(body));
//     } else {
//       toast.warn('Please fill data first.');
//     }
//   };

//   console.log(serviceTemplateNoteList,"serviceTemplateNoteList");
  

//   return (
//     <>
//       <Box sx={boxWrapper}>
//         <Grid container spacing={2}>
//           <Grid item xs={12}>
//             <Box sx={inputStyle}>
//               <StyledDataTable
//                 title=""
//                 columns={tableColums}
//                 data={data}
//                 direction="auto"
//                 responsive
//                 subHeaderAlign="right"
//                 subHeaderWrap
//                 fixedHeader
//                 highlightOnHover
//                 pointerOnHover
//               />
//             </Box>
//           </Grid>
//           {/* <Grid item xs={12}>
//             {data?.length < consentsList?.length && (
//               <MuiSubmitBtn
//                 variant="text"
//                 textSize="1rem"
//                 marginLeft="0px"
//                 width="8rem"
//                 type="button"
//                 startIcon={<AddIcon />}
//                 text={t('add_more')}
//                 onClick={() => handleAddMore()}
//               />
//             )}
//           </Grid>
//           <Grid item xs={12} textAlign="right">
//             <MuiSubmitBtn
//               variant="contained"
//               textSize="1rem"
//               marginLeft="0px"
//               type="button"
//               text={t('save')}
//               onClick={() => handleSave()}
//             />
//           </Grid> */}
//         </Grid>
//       </Box>
//     </>
//   );
// };

// export default AssignedForms;

// const inputStyle = {
//   width: '100%',
//   fieldset: {
//     border: 'none',
//   },
// };



import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ServiceApptFormsModal from './service-appt-forms-modal';
import { useSelector } from 'react-redux';
import ServiceApptTemplateForms from './service-appt-template-forms';
import FormRefreshBtn from './FormRefreshBtn';

const AssignedForms = () => {
    const { id } = useParams();
  const [isShow, setShow] = useState(false);
  // const [value, setValue] = useState(0);
  const [tempType, setTempType] = useState('');

  const handleAddApptForm = () => {
    setShow(true);
  };


  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} md={3.3}>
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          <FormRefreshBtn />
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddApptForm()}
          />
        </Grid>
        <Grid item xs={12}>
            <ServiceApptTemplateForms />
        </Grid>
      </Grid>

      {isShow && 
      <ServiceApptFormsModal open={isShow} close={() => setShow(false)} tempType={tempType} />
      }
    </>
  );
};

export default AssignedForms;

