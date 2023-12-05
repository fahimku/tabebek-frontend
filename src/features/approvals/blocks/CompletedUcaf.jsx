import {
  Document,
  Font,
  Image,
  Page,
  PDFViewer,
  StyleSheet,
  Text,
} from "@react-pdf/renderer";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { logoname } from "../../../constants/images";
import { GetCompletedApprovalUcaf } from "../config/ApprovalApi";

const CompletedUcaf = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
    const { singleCompletedApr } = useSelector((state) => state.ApprovalSlice);

  const [list, setList] = useState([]);
  console.log(singleCompletedApr)

  useEffect(() => {
    dispatch(GetCompletedApprovalUcaf(id))
      .unwrap()
      .then(({ data: { data } }) => {
        setList(data);
      });
  }, []);

  return (
    <PDFViewer style={{ width: "100%", height: "100vh" }}>
      <Document>
        <Page style={styles.body}>
          <div className="page">
            <h1 className="heading">ucaf 2.0</h1>
            <section className="d-flex justify-content-between">
              <div className="receptionCard cardStyle">
                <p className="title">
                  To be completed & ID verified by the reciption/nurse:
                </p>
                <p className="dottedLine">
                  <span className="textLabel">Provider Name: </span>
                  {/* {provider_name} */}
                </p>
                <div className="d-flex justify-content-between">
                  <p className="dottedLine">
                    <span className="textLabel">Insurance Company Name:</span>{" "}
                    {/* {insurance_company} */}
                  </p>
                  <p className="dottedLine">
                    <span className="textLabel">TPA Company Name:</span>{" "}
                    {/* {tpa_name} */}
                  </p>
                </div>
                <div className="d-flex justify-content-between">
                  <p className="dottedLine">
                    <span className="textLabel">Patient File Number:</span>{" "}
                    {/* {patient_mrn} */}
                  </p>
                  <p className="dottedLine">
                    {/* <span className="textLabel">Dept:</span> {speciality_name} */}
                  </p>
                </div>
                <div className="d-flex">
                  <p
                    style={{
                      marginRight: "2rem",
                    }}
                  >
                    <span className="textLabel">Marital Status:</span>{" "}
                    {/* {marital_status} */}
                  </p>
                </div>
                <p>
                  <span className="textLabel">Date of visit:</span>{" "}
                  {/* {appointment_date} */}
                </p>
                <div className="d-flex">
                  <p
                    style={{
                      marginRight: "5px",
                    }}
                  >
                    <span className="textLabel">
                      {/* New visit ({appointment_type}) | */}
                    </span>
                  </p>
                  <p
                    style={{
                      marginRight: "5px",
                    }}
                  >
                    <span className="textLabel">
                      {/* Visit Type ({visit_type}) | */}
                    </span>
                  </p>
                </div>
              </div>
            </section>
          </div>
          <Text style={styles.header} fixed>
            ~ invoice ~
          </Text>
          <Text style={styles.title}>{list?.insurance_company}</Text>
          <Text style={styles.author}>{list?.approval_date}</Text>

          <Image style={styles.image} src={logoname} />
          <Text style={styles.subtitle}>{list?.appointment_type}</Text>

          {/* page numbering */}
          <Text
            style={styles.pageNumber}
            render={({ pageNumber, totalPages }) =>
              `${pageNumber} / ${totalPages}`
            }
            fixed
          />
        </Page>
      </Document>
    </PDFViewer>
  );
};

Font.register({
  family: "Oswald",
  src: "https://fonts.gstatic.com/s/oswald/v13/Y_TKV6o8WovbUd3m_X9aAA.ttf",
});

const styles = StyleSheet.create({
  body: {
    paddingTop: 35,
    paddingBottom: 65,
    paddingHorizontal: 35,
  },
  title: {
    fontSize: 24,
    textAlign: "center",
    fontFamily: "Oswald",
  },
  author: {
    fontSize: 12,
    textAlign: "center",
    marginBottom: 40,
  },
  subtitle: {
    fontSize: 18,
    margin: 12,
    fontFamily: "Oswald",
  },
  text: {
    margin: 12,
    fontSize: 14,
    textAlign: "justify",
    fontFamily: "Times-Roman",
  },
  image: {
    marginVertical: 15,
    marginHorizontal: 100,
  },
  header: {
    fontSize: 12,
    marginBottom: 20,
    textAlign: "center",
    color: "grey",
  },
  pageNumber: {
    position: "absolute",
    fontSize: 12,
    bottom: 30,
    left: 0,
    right: 0,
    textAlign: "center",
    color: "grey",
  },
});

export default CompletedUcaf;
