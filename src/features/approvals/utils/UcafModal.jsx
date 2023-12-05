// eslint-disable-line max-len
import { t } from 'i18next';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../components/form/MuiDialog';
import './ucaf.css';
import { handleUcafData } from '../config/ApprovalSlice';
import { Avatar } from '@mui/material';

const UcafModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { ucafDataList } = useSelector((state) => state.ApprovalSlice);
  const {
    // id,
    provider_name,
    appointment_date,
    patient_mrn,
    patient_name,
    doctor_name,
    insurance_company_information,
    // patient_id,
    // staff_id,
    speciality_name,
    // insurance_company_id,
    // policy_id,
    // class_id,
    // approval_status,
    approval_number,
    user_information,
    presentIllness,
    staff_information,
    marital_status,
    visit_type,
    appointment_type,
    iqama_id_no,
    // id_type,
    gender,
    date_of_birth,
    policy_information,
    class_information,
    chief_complaint,
    appointment_diagnosis,
    service_list,
    vitalSign,
    signature,
    stamp,
  } = ucafDataList;
  const illnessExtract = presentIllness?.title ? JSON.parse(presentIllness?.title) : {};
  // console.log(ucafDataList);

  return (
    <MuiDialog
      open={open}
      close={() => {
        dispatch(handleUcafData());
        close();
      }}
      title={t('')}
      size="lg"
    >
      <div className="page">
        <h1 className="heading">ucaf 2.0</h1>
        <section className="d-flex justify-content-between">
          <div className="receptionCard cardStyle">
            <p className="title">To be completed & ID verified by the reciption/nurse:</p>
            <p className="dottedLine">
              <span className="textLabel">Provider Name: </span>
              {provider_name || '-'}
            </p>
            <div className="d-flex justify-content-between">
              <p className="dottedLine">
                <span className="textLabel">Insurance Company Name:</span> {insurance_company_information?.name || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">TPA Company Name:</span> {insurance_company_information?.tpa_name || '-'}
              </p>
            </div>
            <div className="d-flex justify-content-between">
              <p className="dottedLine">
                <span className="textLabel">Patient File Number:</span> {patient_mrn || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">Dept:</span> {speciality_name || '-'}
              </p>
            </div>
            <div className="d-flex">
              <p
                style={{
                  marginRight: '2rem',
                }}
              >
                <span className="textLabel">Marital Status:</span> {marital_status || '-'}
              </p>
              {/* <p
                style={{
                  marginRight: "2rem",
                }}
              >
                <span className="textLabel">
                  Married ({marital_status})
                </span>
              </p> */}
              {/* <p
                style={{
                  marginRight: "2rem",
                }}
              >
                <span className="textLabel">
                  Plan Type (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p> */}
            </div>
            <p>
              <span className="textLabel">Date of visit:</span> {appointment_date || '-'}
            </p>
            <div className="d-flex">
              <p
                style={{
                  marginRight: '5px',
                }}
              >
                <span className="textLabel">New visit ({appointment_type || '-'}) |</span>
              </p>
              <p
                style={{
                  marginRight: '5px',
                }}
              >
                <span className="textLabel">Visit Type ({visit_type || '-'}) |</span>
              </p>
              {/* <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Refill (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p> */}
              {/* <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Walk In (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p> */}
              {/* <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Referrals (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p> */}
            </div>
          </div>
          <div className="embossCard cardStyle">
            <p className="title">Print/Fill in clear letters or Emboss Card:</p>
            <p className="dottedLine">
              <span className="textLabel">Insured Name:</span> {patient_name || '-'}
            </p>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">ID.Card No.:</span> {iqama_id_no || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">Sex:</span> {gender || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">Age:</span> {date_of_birth || '-'}
              </p>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">Policy Holder:</span> {policy_information?.policy_holder_name || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">Policy No:</span> {policy_information?.policy_number || '-'}
              </p>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">Expiry Date: </span> {policy_information?.expiry_date || '-'}
              </p>
              <p className="dottedLine">
                <span className="textLabel">Class:</span> {class_information?.class_name || '-'}
              </p>
            </div>
            <p className="dottedLine mt-2">
              <span className="textLabel">Approval:</span> {approval_number || '-'}
            </p>
          </div>
        </section>
        <section className="physicianCard cardStyle mt-2">
          <p className="title">To be Completed by the Attending PHYSICIAN: Please tick(&#10004;)</p>
          <div className="d-flex align-item-center justify-content-between">
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">
                Inpatient (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                {/* (&nbsp;&nbsp; &#10004; &nbsp;&nbsp;) */}
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">
                Outpatient (&nbsp;&nbsp; &#10004; &nbsp;&nbsp;)
                {/* (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) */}
              </span>
            </p>
            <div className="d-flex align-item-center emergencyCase">
              <p
                className="mb-0"
                style={{
                  padding: '2px 5px',
                }}
              >
                <span className="textLabel">Emergency Case (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)|</span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: '2px 5px',
                }}
              >
                <span className="textLabel">Emergency Level: </span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: '2px 5px',
                  marginRight: '1rem',
                }}
              >
                <span className="textLabel">1 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: '2px 5px',
                  marginRight: '1rem',
                }}
              >
                <span className="textLabel">2 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: '2px 5px',
                  marginRight: '1rem',
                }}
              >
                <span className="textLabel">3 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
              </p>
            </div>
          </div>
          <div className="d-flex justify-content-between mt-2">
            <p className="dottedLine">
              <span className="textLabel">BP: </span>&nbsp;&nbsp;{' '}
              {`${vitalSign?.bp_systollc || '-'} / ${vitalSign?.bp_diastolic || '-'}`}
            </p>
            <p className="dottedLine">
              <span className="textLabel">Pulse:</span>&nbsp;&nbsp; {vitalSign?.pulse || '-'}
            </p>
            <p className="dottedLine">
              <span className="textLabel">Temp:</span>&nbsp;&nbsp; {vitalSign?.temperature || '-'}
            </p>
            <p className="dottedLine">
              <span className="textLabel">Weight:</span>&nbsp;&nbsp; {vitalSign?.weight || '-'}
            </p>
            <p className="dottedLine">
              <span className="textLabel">Height:</span>&nbsp;&nbsp; {vitalSign?.height || '-'}
            </p>
            <p className="dottedLine">
              <span className="textLabel">R.R:</span>&nbsp;&nbsp; {vitalSign?.respiratory_rate || '-'}
            </p>
            <p className="dottedLine">
              <span className="textLabel">Duration of illness:</span>&nbsp;&nbsp; {vitalSign?.bp_systollc || '-'}
            </p>
          </div>
          <p className="dottedLine">
            <span className="textLabel">Chief Complaints and Main Symptoms:</span>&nbsp;&nbsp; {chief_complaint || '-'}
          </p>
          <p className="dottedLine">
            <span className="textLabel">Significant Signs:</span>&nbsp;&nbsp; {illnessExtract?.sign || '-'}
          </p>
          <p className="dottedLine">
            <span className="textLabel">Other Conditions:</span>&nbsp;&nbsp; {illnessExtract?.notes || '-'}
          </p>
          <p className="dottedLine">
            <span className="textLabel">Diagnosis:</span>&nbsp;&nbsp; {appointment_diagnosis || '-'}
          </p>
          <div className="d-flex justify-content-between border-bottom-2">
            <p className="dottedLine">
              <span className="textLabel">
                {' '}
                Principal Code:<sup></sup>
              </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                2<sup>nd</sup> Code:
              </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                3<sup>rd</sup> Code:
              </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                4<sup>th</sup> Code:
              </span>
            </p>
          </div>
          <p className="title">Please tick(&#10004;) where appropriate:</p>
          <div className="d-flex align-item-center flex-wrap diseases">
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Chronic (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Congenital (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">RTA (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Work Related (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Vaccination (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Check-Up (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Psychiatric (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Infertility (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: '2rem',
              }}
            >
              <span className="textLabel">Pregnancy (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="dottedLine"
              style={{
                marginBottom: '0',
                width: '50%',
              }}
            >
              <span className="textLabel">Indicate LMP:</span>
            </p>
          </div>

          <p
            style={{
              margin: '10px 0',
            }}
          >
            Suggestive line(s) of management: Kindly, enumerate the recommended investigaions, and/or procedures
            <span
              style={{
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              For outpatient approvals only:
            </span>
          </p>
          <table
            className="tableStyle"
            style={{
              width: '100%',
            }}
          >
            <tr>
              <th className="tableHead">Code</th>
              <th className="tableHead">Description/Service</th>
              {/* <th className="tableHead">Type</th> */}
              <th className="tableHead">Quantity</th>
              <th className="tableHead">cost</th>
            </tr>
            {service_list?.map((item) => (
              <tr>
                <td className="tableData">{item?.service_code}</td>
                <td className="tableData">{item?.service_description_english}</td>
                <td className="tableData">{item?.quantity}</td>
                <td className="tableData">{parseInt(item?.gross_amount) - parseInt(item?.discount_amount)}</td>
              </tr>
            ))}
          </table>
          <p
            style={{
              margin: '10px 0',
            }}
          >
            Providers Approval/Coding Staff must review/code the recommended service(s) and allocate cost and complete
            the following
          </p>
          <div className="d-flex justify-content-between mt-1">
            <p className="dottedLine">
              <span className="textLabel"> Completed/Coded By:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel"> Signature:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel"> Date:</span>
            </p>
          </div>
          <table
            className="tableStyle"
            style={{
              width: '100%',
            }}
          >
            <tr>
              <th className="tableHead">Medication Name (Generic Name)</th>
              <th className="tableHead">Type</th>
              <th className="tableHead">Quantity</th>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
          </table>
          <p
            style={{
              margin: '10px 0',
            }}
          >
            In Case management Form (CMF1.0) included
            <span
              style={{
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              Yes ()
            </span>
            <span
              style={{
                fontWeight: 'bold',
                color: 'black',
              }}
            >
              No ()
            </span>
          </p>
          <p className="dottedLine">
            <span className="textLabel">Please specify possible line of management when applicable:</span>
          </p>
          <div className="d-flex justify-content-between mt-1">
            <p className="dottedLine">
              <span className="textLabel"> Estimaed Length of stay:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Expected date of admission:</span>
            </p>
          </div>
        </section>

        <section className="d-flex justify-content-between physicianCard cardStyle mt-2">
          <div
            style={{
              borderRight: '1px solid black',
              paddingRight: '10px',
            }}
          >
            <p>
              I hereby certify that ALL information mentined are correct and that the medical services shown on this
              form were medically indicated and necessary for the management of this case.
            </p>
            <div className="d-flex justify-content-between">
              <div
                style={{
                  width: '15%',
                  textAlign: 'center',
                }}
              >
                Physician
                <br />
                <p
                  style={{
                    borderBottom: '1px dashed black',
                    marginTop: '2rem',
                  }}
                >
                  {staff_information?.name}
                </p>
              </div>
              <div
                style={{
                  width: '30%',
                  textAlign: 'center',
                }}
              >
                Signature
                <br />
                <img
                  src={user_information?.signature}
                  alt="signature"
                  style={{
                    margin: '1rem auto',
                    padding: '5px',
                    width: '80%',
                    height: '80px',
                  }}
                />
                {/* <Avatar
                  src={signature}
                  sx={{
                    borderRadius: '0',
                    margin: '1rem auto',
                    padding: '5px',
                    width: '100%',
                    height: '80px',
                  }}
                /> */}
              </div>
              <div
                style={{
                  width: '30%',
                  textAlign: 'center',
                }}
              >
                Stamp
                <br />
                <Avatar
                  src={user_information?.stamp}
                  sx={{
                    margin: '1rem auto',
                    padding: '5px',
                    border: '1px dashed black',
                    width: '5rem',
                    height: '5rem',
                  }}
                />
              </div>
              <div
                style={{
                  width: '15%',
                  textAlign: 'center',
                }}
              >
                Date
                <br />
                <p
                  style={{
                    borderBottom: '1px dashed black',
                    marginTop: '2rem',
                  }}
                >
                  {appointment_date}
                </p>
              </div>
            </div>
          </div>
          <div
            style={{
              paddingLeft: '10px',
            }}
          >
            <p>
              I hereby certify that ALL statements and information provided concerning patient identification and the
              present illness or injury are TRUE.
            </p>
            <p className="dottedLine">
              <span className="textLabel">Name[and relationship(if guardian)]:</span>
            </p>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel"> Signature(*)</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Date</span>
              </p>
            </div>
          </div>
        </section>
        <section className="physicianCard cardStyle mt-2">
          <div className="d-flex align-item-center justify-content-between">
            <p className="title mb-0">For Insurance Company Use Only:</p>
            <p className="mb-0">
              <span className="textLabel">Approved (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p className="mb-0">
              <span className="textLabel">Not Approved (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)</span>
            </p>
            <p
              className="dottedLine mb-0"
              style={{
                width: '20%',
              }}
            >
              <span className="textLabel">Approval No:</span>
            </p>
            <p
              className="dottedLine mb-0"
              style={{
                width: '20%',
              }}
            >
              <span className="textLabel">Approval validity:</span>
            </p>
          </div>
          <div className="border-bottom-2">
            <p className="dottedLine mt-2">
              <span className="textLabel">
                Comments (include approved days/services if different from the requested)
              </span>
            </p>
          </div>
          <div className="d-flex justify-content-between mt-2">
            <p className="dottedLine">
              <span className="textLabel">
                Approved/Disapproved By:<sup></sup>
              </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                Signature:<sup></sup>
              </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                Date:<sup></sup>
              </span>
            </p>
          </div>
        </section>
      </div>
    </MuiDialog>
  );
};

export default UcafModal;
