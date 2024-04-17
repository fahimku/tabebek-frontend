import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import { useSelector } from 'react-redux';
import DeliveryNoteDetails from './delivery-note-details/DeliveryNoteDetails';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DeliveryNotePrintComplete from './delivery-note-details/DeliveryNotePrintComplete';
import { GetSingleDeliveryNote, PrintDeliveryNote } from '../config/DeliveryNoteApi';
import DeliveryNotePrintDraft from './delivery-note-details/DeliveryNotePrintDraft';

const AddUpdateDeliveryNote = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const { singleSOForDelivery, deliveryNoteServices } = useSelector((state) => state.DeliveryNoteSlice);

  //   const { singleProduct } = useSelector((s) => s.InventoryProductsSlice);

  const [value, setValue] = useState(0);
  const [printObj, setPrintObj] = useState(null);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <DeliveryNoteDetails />,
      isShow: true,
    },
    {
      label: 'Address & Contact',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Terms',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'More Info',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Connections',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];

  console.log('state', state);

  return (
    <>
      <TitleWrapper>
        <GoBack to="/billings/1" />
        <HeadTitle>
          <Box marginRight={1}>{t(id ? 'Update Delivery Note' : viewOnly ? 'Delivery Note' : 'New Delivery Note')}</Box>

          <Box ml={'auto'}>
            {state?.isView ? (
              <InvoiceToolbar
                handleOpen={() => {
                  dispatch(PrintDeliveryNote(state?.deliverNoteId))
                    .unwrap()
                    .then(({ data }) => {
                      setPrintObj(data.data);
                    });
                }}
              >
                <DeliveryNotePrintComplete printObj={printObj} />
              </InvoiceToolbar>
            ) : (
              <InvoiceToolbar
                handleOpen={() => {
                  const body = { id, apptId: state?.apptId };
                  dispatch(GetSingleDeliveryNote(body))
                    .unwrap()
                    .then(({ data }) => {
                      if (data?.success) {
                        console.log('data', data);
                        setPrintObj(data?.data);
                      }
                    });
                }}
              >
                <DeliveryNotePrintDraft printObj={printObj} />
              </InvoiceToolbar>
            )}
          </Box>
          {/* {handleStatus(id || viewOnly ? singleServiceOrderObj?.status : 'New')} */}
        </HeadTitle>
        {/* <Wrapper>{singleServiceOrderObj?.id && <ServiceOrderTableAction />}</Wrapper> */}
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="services & packages">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isShow ? 'block' : 'none',
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default AddUpdateDeliveryNote;
