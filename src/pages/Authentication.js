import React from 'react';
import Register from '../features/authentication/Register';
import SignIn from '../features/authentication/SignIn';
import Page from 'src/components/Page';

const Authentication = () => {
  return (
    <>
      <Page title="Tabebek | Auth">
        <SignIn />
      </Page>
    </>
  );
};

export default Authentication;

// const { t, i18n } = useTranslation();
//   const dispatch = useDispatch();
//   const { isRtl } = useSelector((state) => state.sharedSlice);

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     document.body.dir = i18n.dir();
//   };

{
  /* <MuiTextField label={t("app_title")} />
      <MuiDatePicker />
      <Typography>{t("app_title")}</Typography>
      <Button
        onClick={() => {
          changeLanguage(isRtl ? "ar" : "en");
          dispatch(HandleRtl(!isRtl));
        }}
      >
        {t("language")}
      </Button>
      <MuiTable headList={["name", "value", "good"]}>
        {[1, 2, 3, 4].map((item) => (
          <TableRow key={item}>
            <TableCell>{item}</TableCell>
            <TableCell>{item}</TableCell>
            <TableCell>{item}</TableCell>
          </TableRow>
        ))}
      </MuiTable> */
}
