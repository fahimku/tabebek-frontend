import { Button } from "@mui/material"
import { t } from "i18next"
import GoBack from "src/components/ui/GoBack"
import { HeadTitle, TitleWrapper, Wrapper } from "src/services/shared/sharedStyle"
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from "react-router-dom";


const PurchaseBill = () => {

    const navigate = useNavigate();

  return (
      <TitleWrapper>
          <GoBack to="/buying" />
          <HeadTitle>{t("Purchase bill")}</HeadTitle>
          <Wrapper>
              <Button
                sx={{ textTransform: 'capitalize' }}
                variant="outlined"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => navigate('add')}
            >
              {t('new')}
              </Button>
          </Wrapper>
    </TitleWrapper>
  )
}

export default PurchaseBill