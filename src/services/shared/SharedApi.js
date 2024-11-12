import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../config/AsyncAxiosInstance';
import apiInstance from '../../config/AxiosInstance';
import { baseUrl } from '../../config/baseUrl';
import { DownloadImageLink } from '../../constants/helper';
import store from '../store';

// const bearerToken = store.getState().AuthSlice.userData.accessToken;

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

// const fetchParams = {
//   method: "GET",
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: "Bearer " + bearerToken,
//   },
// };

export const GetDocuments = createAsyncThunk('shared/GetDocuments', async (body) => {
  let result = await AsyncInstance.post(`get-document/${body.type}/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddDocument = createAsyncThunk('shared/AddDocument', async (body) => {
  // console.log(body);
  const formData = new FormData();
  formData.append('document', body.document);
  formData.append('title', body.title);
  formData.append('issue_date', body.issue_date);
  formData.append('expiry_date', body.expiry_date);
  formData.append('type', body.type);
  formData.append('id', body?.id);
  formData.append('staff_ids', body?.staff_ids || '');

  let result = await apiInstance
    .post(`uplode-document`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDocument = createAsyncThunk('shared/UpdateDocument', async (body) => {
  // console.log(body);
  const formData = new FormData();
  formData.append('document', body.docObj.document || null);
  formData.append('title', body.docObj.title || null);
  formData.append('issue_date', body.docObj.issue_date || null);
  formData.append('expiry_date', body.docObj.expiry_date || null);
  formData.append('type', body.docObj.type || null);
  formData.append('id', body.docObj?.id || null);

  let result = await apiInstance
    .post(`update-document/${body.docMode}`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteDocument = createAsyncThunk('shared/DeleteDocument', async (id) => {
  let result = await apiInstance
    .get(`delete-document/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DownloadDocument = createAsyncThunk('shared/DownloadDocument', async (body) => {
  apiInstance
    .get(`download-document/${body.id}`, {
      responseType: 'blob',
    })
    .then((response) => {
      console.log('response', response);
      return DownloadImageLink(response.data, body.document);
    });
});

export const GetLanguages = createAsyncThunk('shared/GetLanguages', async () => {
  let result = await AsyncInstance.get(`general-common-setting/languages`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientSource = createAsyncThunk('shared/GetPatientSource', async () => {
  let result = await AsyncInstance.get(`general-common-setting/patient_source`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientCategories = createAsyncThunk('shared/GetPatientCategories', async () => {
  let result = await AsyncInstance.get(`general-common-setting/patient_category`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUSpecialities = createAsyncThunk('shared/GetBUSpecialities', async () => {
  let result = await AsyncInstance.get(`business_unit_specialities`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUSubSpecialities = createAsyncThunk('shared/GetBUSubSpecialities', async (id) => {
  let result = await apiInstance
    .get(`sub-specialities/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUUsers = createAsyncThunk('shared/GetBUUsers', async () => {
  let result = await AsyncInstance.get(`business-unit-user`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const RandomGeneratedCode = createAsyncThunk('shared/RandomGeneratedCode', async (type) => {
  let result = await AsyncInstance.get(`code-generate/${type}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SearchICDCode = createAsyncThunk('shared/SearchICDCode', async (text) => {
  let result = await AsyncInstance.get(`search-icd-code/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientSearchApi = createAsyncThunk('shared/PatientSearchApi', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptHashedInfo = createAsyncThunk('shared/ApptHashedInfo', async (hashArr) => {
  // var newArr = [];
  // hashArr?.map((i) => {
  //   newArr.push({
  //     hashKey: i,
  //   });
  // });

  return await AsyncInstance.post(`share-patient-attendance`, {
    hash_id: hashArr,
  })
    .then((response) => response)
    .catch((error) => error.response);
});

export const StoreApptCertificateInfo = createAsyncThunk('shared/StoreApptCertificateInfo', async (body) => {
  return await apiInstance
    .post(`submit-patient-attendance`, body)
    .then((response) => response)
    .catch((error) => error.response);
});
export const SubmitPatientConsentForm = createAsyncThunk('shared/SubmitPatientConsentForm', async (body) => {
  return await apiInstance
    .post(`submit-patient-consent-form`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const ConsentHashedInfo = createAsyncThunk('shared/ApptHashedInfo', async (hashArr) => {
  // var newArr = [];
  // hashArr?.map((i) => {
  //   newArr.push({
  //     hashKey: i,
  //   });
  // });

  return await AsyncInstance.post(`share-patient-consent-form`, {
    hash_id: hashArr,
  })
    .then((response) => response)
    .catch((error) => error.response);
});

export const StoreConsentInfo = createAsyncThunk('shared/StoreApptCertificateInfo', async (body) => {
  return await apiInstance
    .post(`submit-patient-consent-form`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const ExportFile = createAsyncThunk('shared/ExportFile', async (type) => {
  fetch(`${baseUrl}export-file/${type}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('bearerToken'),
    },
  })
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'file.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    });
});

export const ImportFile = createAsyncThunk('shared/ImportFile', async (body) => {
  const formData = new FormData();
  formData.append('type', body.type);
  formData.append('file', body.file);
  formData.append('insurance_company_id', body?.insurance_company_id ? body?.insurance_company_id : '');
  // console.log(body);

  let result = await apiInstance
    .post(`import-file`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ExcelFormat = createAsyncThunk('shared/ExcelFormat', async (body) => {
  fetch(`${baseUrl}download-excel-format/${body?.type}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + localStorage.getItem('bearerToken'),
    },
  })
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${body.name}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    });
});

// const handleUserRosterManully = () => {
//   const userArr = [
//     {
//       id: '10942',
//       name: 'Hassan AlZamanan',
//       email: 'hasanz@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10943',
//       name: 'Khalid Al Hoshan',
//       email: 'khalidhu@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '34',
//     },
//     {
//       id: '10945',
//       name: 'Marion De Jesus',
//       email: 'marionde@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10946',
//       name: 'Yahya Muhammad',
//       email: 'yahyarifaiy@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10948',
//       name: 'Turki Mohammed Al-Qahtani',
//       email: 'turki@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10949',
//       name: 'Shehata Mohamed',
//       email: 'dr.shehata@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '40',
//     },
//     {
//       id: '10950',
//       name: 'Sarah Hassan',
//       email: 'sarahhassan@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '35',
//     },
//     {
//       id: '10951',
//       name: 'Sampurna Jayen',
//       email: 'sampurna.jayn@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '34',
//     },
//     {
//       id: '10953',
//       name: 'Richard Latiegeo',
//       email: 'ritshardlatigo@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10968',
//       name: 'Maryam Jafar Saud Tannab',
//       email: 'maryamtn@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '36',
//     },
//     {
//       id: '10969',
//       name: 'Mohammed Jamal Ghabban',
//       email: 'mohammedjamal@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10970',
//       name: 'Mustafa Maher',
//       email: 'moustfa@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '10971',
//       name: 'Nour Ghaleb AbdulKarem',
//       email: 'noor@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '35',
//     },
//     {
//       id: '10975',
//       name: 'Ayshah Manna',
//       email: 'ayshahm@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '10976',
//       name: 'Mohammed Shalaby',
//       email: 'mohammedshalbi@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '10983',
//       name: 'Ralph Torres',
//       email: 'Ralph@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '46',
//     },
//     {
//       id: '10985',
//       name: 'Mohammed Dhahi',
//       email: 'mohammeddahi@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '33',
//     },
//     {
//       id: '10986',
//       name: 'Sadiah Saleh Al-Hasani',
//       email: 'sadyah@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '36',
//     },
//     {
//       id: '10990',
//       name: 'Ali Kamel',
//       email: 'alikamal@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '40',
//     },
//     {
//       id: '10992',
//       name: 'Anwar Al-Bashabsheh',
//       email: 'anwar@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '34',
//     },
//     {
//       id: '10994',
//       name: 'Montaha Kaiser Jaffri',
//       email: 'Montha@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '34',
//     },
//     {
//       id: '21282',
//       name: 'Mohammed kamel',
//       email: 'Mohammedtabie@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21283',
//       name: 'Rayan Abdulaziz',
//       email: 'rayanalmalki@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '34',
//     },
//     {
//       id: '21284',
//       name: 'Salem Alwadai',
//       email: 'salim@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '34',
//     },
//     {
//       id: '21285',
//       name: 'Abdullah Subhan',
//       email: 'abdullahsubhan@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21288',
//       name: 'Munira Al-Abbad',
//       email: 'munerah@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '35',
//     },
//     {
//       id: '21289',
//       name: 'Laila Al Hamar',
//       email: 'laila@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '36',
//     },
//     {
//       id: '21290',
//       name: 'Sultan Al-Tilidi',
//       email: 'sultan@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21291',
//       name: 'Ziyad Al Sufyani',
//       email: 'ziyad@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21292',
//       name: 'Jamah Hassan Hamdi',
//       email: 'jamah@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21293',
//       name: 'Ahmed Rizk Mahmoud',
//       email: 'ahmedrezk@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21294',
//       name: 'Osama Smaili',
//       email: 'osamah@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21295',
//       name: 'Jose Jordan',
//       email: 'josejourdanreyes@yahoo.com',
//       default_business_unit_id: '88',
//       role_id: '46',
//     },
//     {
//       id: '21296',
//       name: 'Gerardo Paul',
//       email: 'gerard@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '46',
//     },
//     { id: '21297', name: 'Firas Daoud', email: 'firas@eradah-pt.com', default_business_unit_id: '83', role_id: '34' },
//     { id: '21298', name: 'Alaa Daoud', email: 'alaa@eradah-pt.com', default_business_unit_id: '83', role_id: '34' },
//     {
//       id: '21299',
//       name: 'Abdulrahman Al Motairi',
//       email: 'a.almutairy@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '34',
//     },
//     {
//       id: '21300',
//       name: 'Nourah AlBishi',
//       email: 'norah@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '36',
//     },
//     {
//       id: '21301',
//       name: 'Roaa Haitham Al-Azzeh',
//       email: 'ROUA@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '35',
//     },
//     {
//       id: '21303',
//       name: 'Ahmed Sanyor',
//       email: 'ahmedsen@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '21305',
//       name: 'Reham Alamri',
//       email: 'riham@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '35',
//     },
//     {
//       id: '21308',
//       name: 'Monther Abdo',
//       email: 'monther@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '34',
//     },
//     {
//       id: '21309',
//       name: 'Abdullah Al Omry',
//       email: 'abdallahalamri@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '33',
//     },
//     {
//       id: '21312',
//       name: 'Ahmed shahin',
//       email: 'ahmed.shahin@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '40',
//     },
//     {
//       id: '21313',
//       name: 'AbdulRahman Al-Amari',
//       email: 'abdulrahmanammari@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '21314',
//       name: 'Ronnie Villamayor',
//       email: 'ronnie@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '46',
//     },
//     {
//       id: '21315',
//       name: 'Taha Abdulaziz',
//       email: 'taha@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '21317',
//       name: 'Ahmed Hosny Rabea Al-Nazly',
//       email: 'ahmedelnazly@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '46',
//     },
//     {
//       id: '21318',
//       name: 'Sarah Al-Zayer',
//       email: 'salzayer@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '35',
//     },
//     {
//       id: '21319',
//       name: 'Shahed Abdulrahman',
//       email: 'shada@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '34',
//     },
//     {
//       id: '21320',
//       name: 'Zahra Al Basri',
//       email: 'zahrahbs@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '36',
//     },
//     {
//       id: '21323',
//       name: 'Abdullah Al-kharroubi',
//       email: 'abdullahkharubi@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '34',
//     },
//     {
//       id: '21324',
//       name: 'Haitham Farghali',
//       email: 'haytham@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '40',
//     },
//     { id: '21325', name: 'Hanan Jaber', email: 'HANAN@ERADAH-PT.COM', default_business_unit_id: '88', role_id: '34' },
//     {
//       id: '21326',
//       name: 'Ghufran Al-Buri',
//       email: 'GHUFRAN@ERADAH-PT.COM',
//       default_business_unit_id: '88',
//       role_id: '35',
//     },
//     {
//       id: '21327',
//       name: 'Abdullah Idris',
//       email: 'ABDULLAHIDRES@ERADAH-PT.COM',
//       default_business_unit_id: '88',
//       role_id: '33',
//     },
//     {
//       id: '21329',
//       name: 'Abdullah Al-Hazmi',
//       email: 'ABDULLAHHAZMI@ERADAH-PT.COM',
//       default_business_unit_id: '88',
//       role_id: '33',
//     },
//     {
//       id: '21330',
//       name: 'Ruqayya Al Abdali',
//       email: 'RUQAYH@ERADAH-PT.COM',
//       default_business_unit_id: '88',
//       role_id: '36',
//     },
//     {
//       id: '21333',
//       name: 'Zahraa Al-Abdullah',
//       email: 'ZAHRAH@ERADAH-PT.COM',
//       default_business_unit_id: '88',
//       role_id: '36',
//     },
//     { id: '21346', name: 'fghgf', email: 'as@gmail.com', default_business_unit_id: '77', role_id: '38' },
//     {
//       id: '21348',
//       name: 'Ahmed Zahra',
//       email: 'ahmedzahrah@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '21349',
//       name: 'Duaa Alduhbbati',
//       email: 'duaawaddah@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '34',
//     },
//     {
//       id: '21350',
//       name: 'Essa Al Nahyan',
//       email: 'essa@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '21418',
//       name: 'Mohammed Al Ashmawy',
//       email: 'm.ashmawi@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '21520',
//       name: 'Maryam Zaghlah',
//       email: 'Maryamz@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '21561',
//       name: 'Jehad Alshakhtory',
//       email: 'jehad@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '35',
//     },
//     { id: '21562', name: 'Islam Goda', email: 'islam@eradah-pt.com', default_business_unit_id: '83', role_id: '35' },
//     {
//       id: '21573',
//       name: 'Omar Ismael',
//       email: 'omaris@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '33',
//     },
//     {
//       id: '21613',
//       name: 'Mohammed Wadie Sadiq',
//       email: 'm.sadiq@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '36',
//     },
//     {
//       id: '21653',
//       name: 'Abdulrahman Khalefa Alenezy',
//       email: 'a.alenezy@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '34',
//     },
//     {
//       id: '21713',
//       name: 'Salva Parveen',
//       email: 'selva@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '35',
//     },
//     { id: '21848', name: 'Ayat Aloyes', email: 'ayat@eradah-pt.com', default_business_unit_id: '77', role_id: '36' },
//     {
//       id: '21947',
//       name: 'Nader Alshehry',
//       email: 'nader@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '34',
//     },
//     {
//       id: '21948',
//       name: 'Rashid Adbel-Aziz',
//       email: 'rashid@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '34',
//     },
//     {
//       id: '21950',
//       name: 'Abdelelah Abdullah',
//       email: 'A.aldagdash@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '21974',
//       name: 'Wasalallah Mohamed',
//       email: 'waslallah@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '33',
//     },
//     {
//       id: '21998',
//       name: 'Mohamed saeed elhosiney',
//       email: 'mohammeds@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '33',
//     },
//     {
//       id: '22012',
//       name: 'Hamzah Almunsif Borni',
//       email: 'hamzah@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '22107',
//       name: 'Mohammed Azzah',
//       email: 'mohammedazzah@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '35',
//     },
//     {
//       id: '22108',
//       name: 'Mohammed Saqr',
//       email: 'mohammedsaqr@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '33',
//     },
//     {
//       id: '22109',
//       name: 'Barak Sultan Al-Otaibi',
//       email: 'brrak@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '35',
//     },
//     {
//       id: '22186',
//       name: 'Khalid AL SLOUM',
//       email: 'khalids@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '33',
//     },
//     { id: '22244', name: 'ALI', email: 'aliqassem@eradah-pt.com', default_business_unit_id: '88', role_id: '33' },
//     { id: '22245', name: 'Hamad', email: 'hamad@eradah-pt.com', default_business_unit_id: '88', role_id: '34' },
//     { id: '22291', name: 'Majd Alalla', email: 'majd@eradah-pt.com', default_business_unit_id: '77', role_id: '35' },
//     {
//       id: '22314',
//       name: 'Abdullah Ali Al Besher',
//       email: 'Abdullahali@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '36',
//     },
//     {
//       id: '22703',
//       name: 'Reem alruqaiti',
//       email: 'reemrq@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '22753',
//       name: 'Mohammed Sami',
//       email: 'm.sami@eradah-pt.com',
//       default_business_unit_id: '83',
//       role_id: '40',
//     },
//     {
//       id: '22754',
//       name: 'Mahmoud Abbas Khattab Soliman',
//       email: 'mahmoudabbas@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '33',
//     },
//     { id: '22833', name: 'Rawiah', email: 'rawiah@eradah-pt.com', default_business_unit_id: '85', role_id: '35' },
//     {
//       id: '22850',
//       name: 'Ayah Ahmad Abuleil',
//       email: 'ayah@eradah-pt.com',
//       default_business_unit_id: '85',
//       role_id: '35',
//     },
//     {
//       id: '22863',
//       name: 'Ahmad Ramadan',
//       email: 'ahmadramzan@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '52',
//     },
//     { id: '22864', name: 'Hala Takror', email: 'hala@eradah-pt.com', default_business_unit_id: '88', role_id: '52' },
//     { id: '22897', name: 'Hawraa', email: 'Hawraa@eradah-pt.com', default_business_unit_id: '85', role_id: '36' },
//     { id: '22898', name: 'reda', email: 'Reda@eradah-pt.com', default_business_unit_id: '77', role_id: '34' },
//     {
//       id: '23050',
//       name: 'Abdullah norry',
//       email: 'abdullahnoory@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '34',
//     },
//     { id: '23095', name: 'Sahab', email: 'sahab@eradah-pt.com', default_business_unit_id: '87', role_id: '36' },
//     { id: '23132', name: 'Amjad', email: 'Amjad@eradah-pt.com', default_business_unit_id: '77', role_id: '36' },
//     {
//       id: '23233',
//       name: 'Aysha alqhtani',
//       email: 'aysha_alq@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '35',
//     },
//     {
//       id: '23234',
//       name: 'Mryam azzah',
//       email: 'maryamazzah@eradah-pt.com',
//       default_business_unit_id: '77',
//       role_id: '34',
//     },
//     {
//       id: '23235',
//       name: 'Nasser Alhussain',
//       email: 'nasseralhussain@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '34',
//     },
//     {
//       id: '23261',
//       name: 'mohammed hamed',
//       email: 'm.hamed@eradah-pt.com',
//       default_business_unit_id: '87',
//       role_id: '33',
//     },
//     {
//       id: '23268',
//       name: 'Khalid Amman',
//       email: 'khalidamman@eradah-pt.com',
//       default_business_unit_id: '88',
//       role_id: '52',
//     },
//   ];

//   const rosterObj = {
//     user_id: '',
//     business_unit_id: null,
//     clinic_timing_id: null,
//     start_date: '10-03-2024',
//     end_date: '09-04-2024',
//     roster: [
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Sunday',
//         break_time: [],
//       },
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Monday',
//         break_time: [],
//       },
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Tuesday',
//         break_time: [],
//       },
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Wednesday',
//         break_time: [],
//       },
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Thursday',
//         break_time: [],
//       },
//       {
//         available_status: false,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Friday',
//         break_time: [],
//       },
//       {
//         available_status: true,
//         start_time: '09:00:00',
//         end_time: '23:45:00',
//         day: 'Saturday',
//         break_time: [],
//       },
//     ],
//     custom_roster: [],
//   };

//   userArr?.slice(70, 103)?.map((i) => {
//     rosterObj.user_id = i?.id;
//     rosterObj.business_unit_id = i?.default_business_unit_id;
//     if (i?.default_business_unit_id === '77') {
//       rosterObj.clinic_timing_id = 120;
//     } else if (i?.default_business_unit_id === '85') {
//       rosterObj.clinic_timing_id = 118;
//     } else if (i?.default_business_unit_id === '83') {
//       rosterObj.clinic_timing_id = 119;
//     } else if (i?.default_business_unit_id === '87') {
//       rosterObj.clinic_timing_id = 117;
//     } else if (i?.default_business_unit_id === '88') {
//       rosterObj.clinic_timing_id = 116;
//     }
//     console.log(rosterObj);
//     dispatch(
//       AddAssistance({
//         rosterObj,
//       })
//     );
//   });
// };
