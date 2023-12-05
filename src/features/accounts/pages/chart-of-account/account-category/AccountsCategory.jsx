import React from 'react';
import { useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddUpdateAccountCategory from './components/AddUpdateAccountCategory';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { Box, Grid } from '@mui/material';
import CategoryTreeTable from './components/category-data-table/CategoryTreeTable';

function AccountsCategory() {
  const [show, setShow] = useState(false);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/accounts" />
              <HeadTitle>{t('Account Types')}</HeadTitle>
              <Wrapper>
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => {
                    setShow(true);
                  }}
                />
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <CategoryTreeTable />
        </Grid>
      </Box>

      {show && <AddUpdateAccountCategory open={show} close={() => setShow(false)} mode="Add" item={null} />}
    </>
  );
}

export default AccountsCategory;

// useEffect(() => {
//   if (isConfirm) {
//     console.log(actionId);
//     dispatch(DeleteCategory(actionId.id)).then(() => {
//       dispatch(
//         handleAccountCategoryList({
//           check: 'delete',
//           item: actionId.id,
//         })
//       );
//     });
//     setIsConfirm(false);
//     setOpenDelete(false);
//   }
// }, [isConfirm]);
