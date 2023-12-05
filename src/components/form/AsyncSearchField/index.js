// import * as React from "react";
// import TextField from "@mui/material/TextField";
// import Autocomplete from "@mui/material/Autocomplete";
// import CircularProgress from "@mui/material/CircularProgress";
// import { SearchPatient } from "../../../config/AppointmentApi";
// import { useDispatch, useSelector } from "react-redux";
// import {
//   handleAppointmentData,
//   handleBillPackageService,
// } from "../../../config/AppointmentSlice";
// import { toast } from "react-toastify";

// function sleep(delay = 0) {
//   return new Promise((resolve) => {
//     setTimeout(resolve, delay);
//   });
// }

// export default function PatientSearchField({ consultationService }) {
//   const dispatch = useDispatch();
//   const [open, setOpen] = React.useState(false);
//   const [search, setSearch] = React.useState("");
//   const [loading, setLoading] = React.useState(false);
//   //   var loading = search.length !== 0;
//   const { searchPatientList, appointmentData } = useSelector(
//     (state) => state.AppointmentSlice
//   );

//   React.useEffect(() => {
//     let active = true;

//     if (open && search?.length !== 0) {
//       setLoading(true);
//     }

//     if (!loading) {
//       return undefined;
//     }

//     (async () => {
//       await sleep(1e3);

//       if (active && search !== "") {
//         dispatch(
//           SearchPatient({
//             search: search || "",
//           })
//         )
//           .unwrap()
//           .then(({ data }) => {
//             if (data?.success) {
//               setLoading(false);
//             }
//           });
//       }
//     })();
//     return () => {
//       active = false;
//     };
//   }, [search]);

//   const handlePatient = (newValue) => {
//     if (
//       newValue?.iqama_id_no !== "" &&
//       newValue?.country_id !== null &&
//       newValue?.phone !== ""
//     ) {
//       setSearch(newValue);
//       dispatch(
//         handleAppointmentData({
//           check: "patient",
//           value: newValue,
//         })
//       );
//       dispatch(
//         handleBillPackageService({
//           check: "remove",
//           item: consultationService,
//         })
//       );
//       dispatch(
//         handleBillPackageService({
//           check: "empty",
//           item: consultationService,
//         })
//       );
//       dispatch(
//         handleAppointmentData({
//           check: "chargeConsultation",
//           value: false,
//         })
//       );
//     } else {
//       setSearch(search);
//       toast.warn("Please Complete Patient File first..!");
//     }
//   };

//   return (
//     <Autocomplete
//       size="small"
//       open={open}
//       onOpen={() => {
//         setOpen(true);
//       }}
//       onClose={() => {
//         setOpen(false);
//       }}
//       isOptionEqualToValue={(option, value) => option.name === value.name}
//       getOptionLabel={(option) => option.name || ""}
//       options={searchPatientList}
//       loading={loading}
//       value={appointmentData?.patient_id}
//       onChange={(_, newValue) => handlePatient(newValue)}
//       inputValue={search}
//       onInputChange={(_, newValue) => {
//         setSearch(newValue);
//       }}
//       renderInput={(params) => (
//         <TextField
//           {...params}
//           focused
//           label="patient name"
//           placeholder="search patient by name/MRN/Phone/ID"
//           InputProps={{
//             ...params.InputProps,
//             endAdornment: (
//               <React.Fragment>
//                 {loading ? (
//                   <CircularProgress color="inherit" size={20} />
//                 ) : null}
//                 {params.InputProps.endAdornment}
//               </React.Fragment>
//             ),
//           }}
//         />
//       )}
//     />
//   );
// }
