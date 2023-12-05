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
import {
  GetCompletedApprovalUcaf,
  ViewCompletedApr,
} from "../config/ApprovalApi";

const MyDocument = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleCompletedApr } = useSelector((state) => state.ApprovalSlice);

  const [list, setList] = useState([]);

  useEffect(() => {
    dispatch(ViewCompletedApr(id))
      .unwrap()
      .then(({ data: { data } }) => {
        setList(data);
      });
  }, []);

  return (
    <PDFViewer style={{ width: "100%", height: "100vh" }}>
      <Document>
        <Page style={styles.body}>
          <Text style={styles.header} fixed>
            ~ invoice ~
          </Text>
          <Text style={styles.title}>{list?.insurance_company}</Text>
          <Text style={styles.author}>{list?.approval_date}</Text>
          {/* {list?.preauth !== null && ( */}
            <Image style={styles.image} src={logoname} />
          {/* )} */}
          <Text style={styles.subtitle}>{list?.appointment_type}</Text>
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

export default MyDocument;
