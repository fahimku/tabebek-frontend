// eslint-disable-line max-len
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import "./ucaf.css";

const UcafMedicalForm = React.forwardRef(({ invoiceid }, ref) => {
  // const dispatch = useDispatch();
  // const { printInvoiceObj } = useSelector((state) => state.BillingSlice);
  // console.log(printInvoiceObj);

  return (
    <div ref={ref}>
      <div className="page">
        <h1 className="heading">ucaf 2.0</h1>
        <section className="d-flex justify-content-between">
          <div className="receptionCard cardStyle">
            <p className="title">
              To be completed & ID verified by the reciption/nurse:
            </p>
            <p className="dottedLine">
              <span className="textLabel">Provider Name: </span>
              Rizwan ullah
            </p>
            <div className="d-flex justify-content-between">
              <p className="dottedLine">
                <span className="textLabel">Insurance Company Name:</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">TPA Company Name:</span>
              </p>
            </div>
            <div className="d-flex justify-content-between">
              <p className="dottedLine">
                <span className="textLabel">Patient File Number:</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Dept:</span>
              </p>
            </div>
            <div className="d-flex">
              <p
                style={{
                  marginRight: "2rem",
                }}
              >
                <span className="textLabel">
                  Single (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
              <p
                style={{
                  marginRight: "2rem",
                }}
              >
                <span className="textLabel">
                  Married (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
              <p
                style={{
                  marginRight: "2rem",
                }}
              >
                <span className="textLabel">
                  Plan Type (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
            </div>
            <p>
              <span className="textLabel">Date of visit: _ _/_ _/_ _</span>
            </p>
            <div className="d-flex">
              <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  New visit (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p>
              <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Follow Up (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p>
              <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Refill (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p>
              <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Walk In (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;) |
                </span>
              </p>
              <p
                style={{
                  marginRight: "5px",
                }}
              >
                <span className="textLabel">
                  Referrals (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
            </div>
          </div>
          <div className="embossCard cardStyle">
            <p className="title">Print/Fill in clear letters or Emboss Card:</p>
            <p className="dottedLine">
              <span className="textLabel">Insured Name:</span>
            </p>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">ID.Card No.:</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Sex:</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Age:</span>
              </p>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">Policy Holder:</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Policy No:</span>
              </p>
            </div>
            <div className="d-flex justify-content-between mt-2">
              <p className="dottedLine">
                <span className="textLabel">Expiry Date: _ _/_ _/_ _</span>
              </p>
              <p className="dottedLine">
                <span className="textLabel">Class:</span>
              </p>
            </div>
            <p className="dottedLine mt-2">
              <span className="textLabel">Approval:</span>
            </p>
          </div>
        </section>
        <section className="physicianCard cardStyle mt-2">
          <p className="title">
            To be Completed by the Attending PHYSICIAN: Please tick(&#10004;)
          </p>
          <div className="d-flex align-item-center justify-content-between">
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Inpatient (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Outpatient (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <div className="d-flex align-item-center emergencyCase">
              <p
                className="mb-0"
                style={{
                  padding: "2px 5px",
                }}
              >
                <span className="textLabel">
                  Emergency Case (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)|
                </span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: "2px 5px",
                }}
              >
                <span className="textLabel">Emergency Level: </span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: "2px 5px",
                  marginRight: "1rem",
                }}
              >
                <span className="textLabel">
                  1 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: "2px 5px",
                  marginRight: "1rem",
                }}
              >
                <span className="textLabel">
                  2 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
              <p
                className="mb-0"
                style={{
                  padding: "2px 5px",
                  marginRight: "1rem",
                }}
              >
                <span className="textLabel">
                  3 (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
                </span>
              </p>
            </div>
          </div>
          <div className="d-flex justify-content-between mt-2">
            <p className="dottedLine">
              <span className="textLabel">BP: </span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Pluse:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Temp:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Weight:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Height:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">R.R:</span>
            </p>
            <p className="dottedLine">
              <span className="textLabel">Duration of illness:</span>
            </p>
          </div>
          <p className="dottedLine">
            <span className="textLabel">
              Chief Complaints and Main Symptoms:
            </span>
          </p>
          <p className="dottedLine">
            <span className="textLabel">Significant Signs:</span>
          </p>
          <p className="dottedLine">
            <span className="textLabel">Other Conditions:</span>
          </p>
          <p className="dottedLine">
            <span className="textLabel">Diagnosis:</span>
          </p>
          <div className="d-flex justify-content-between border-bottom-2">
            <p className="dottedLine">
              <span className="textLabel">
                {" "}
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
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Chronic (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Congenital (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                RTA (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Work Related (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Vaccination (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Check-Up (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Psychiatric (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Infertility (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="mb-0"
              style={{
                marginRight: "2rem",
              }}
            >
              <span className="textLabel">
                Pregnancy (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="dottedLine"
              style={{
                marginBottom: "0",
                width: "50%",
              }}
            >
              <span className="textLabel">Indicate LMP:</span>
            </p>
          </div>

          <p
            style={{
              margin: "10px 0",
            }}
          >
            Suggestive line(s) of management: Kindly, enumerate the recommended
            investigaions, and/or procedures
            <span
              style={{
                fontWeight: "bold",
                color: "black",
              }}
            >
              For outpatient approvals only:
            </span>
          </p>
          <table
            className="tableStyle"
            style={{
              width: "100%",
            }}
          >
            <tr>
              <th className="tableHead">Code</th>
              <th className="tableHead">Description/Service</th>
              <th className="tableHead">Type</th>
              <th className="tableHead">Quantity</th>
              <th className="tableHead">cost</th>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
            <tr>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
              <td className="tableData"></td>
            </tr>
          </table>
          <p
            style={{
              margin: "10px 0",
            }}
          >
            Providers Approval/Coding Staff must review/code the recommended
            service(s) and allocate cost and complete the following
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
              width: "100%",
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
              margin: "10px 0",
            }}
          >
            In Case management Form (CMF1.0) included
            <span
              style={{
                fontWeight: "bold",
                color: "black",
              }}
            >
              Yes ()
            </span>
            <span
              style={{
                fontWeight: "bold",
                color: "black",
              }}
            >
              No ()
            </span>
          </p>
          <p className="dottedLine">
            <span className="textLabel">
              Please specify possible line of management when applicable:
            </span>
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
              borderRight: "1px solid black",
              paddingRight: "10px",
            }}
          >
            <p>
              I hereby certify that ALL information mentined are correct and
              that the medical services shown on this form were medically
              indicated and necessary for the management of this case.
            </p>
            <div className="d-flex justify-content-between">
              <div>
                Physician
                <br />
                <p
                  style={{
                    borderBottom: "1px dashed black",
                    width: "100%",
                    height: "1.5rem",
                  }}
                ></p>
              </div>
              <div>
                Signature
                <br />
                <p
                  style={{
                    borderBottom: "1px dashed black",
                    width: "100%",
                    height: "1.5rem",
                  }}
                ></p>
              </div>
              <div>
                Stamp
                <br />
                <p
                  style={{
                    borderBottom: "1px dashed black",
                    width: "100%",
                    height: "1.5rem",
                  }}
                ></p>
              </div>
              <div>
                Date
                <br />
                <p
                  style={{
                    borderBottom: "1px dashed black",
                    width: "100%",
                    height: "1.5rem",
                  }}
                ></p>
              </div>
            </div>
          </div>
          <div
            style={{
              paddingLeft: "10px",
            }}
          >
            <p>
              I hereby certify that ALL statements and information provided
              concerning patient identification and the present illness or
              injury are TRUE.
            </p>
            <p className="dottedLine">
              <span className="textLabel">
                Name(and relationship(if guardian):
              </span>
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
              <span className="textLabel">
                Approved (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p className="mb-0">
              <span className="textLabel">
                Not Approved (&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)
              </span>
            </p>
            <p
              className="dottedLine mb-0"
              style={{
                width: "20%",
              }}
            >
              <span className="textLabel">Approval No:</span>
            </p>
            <p
              className="dottedLine mb-0"
              style={{
                width: "20%",
              }}
            >
              <span className="textLabel">Approval validity:</span>
            </p>
          </div>
          <div className="border-bottom-2">
            <p className="dottedLine mt-2">
              <span className="textLabel">
                Comments (include approved days/services if different from the
                requested)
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
    </div>
  );
});

export default UcafMedicalForm;
