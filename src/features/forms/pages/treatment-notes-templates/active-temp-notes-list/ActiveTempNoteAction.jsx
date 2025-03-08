import { IconButton, MenuItem, Typography, DialogActions, Tooltip, Box,Grid , Skeleton, Dialog, Button} from '@mui/material';
import React from 'react';
import { useState,useCallback } from 'react';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteTreatmentNote } from '../config/TreatmentNotesTemplatesApi';
import { handleActiveList } from '../config/TreatmentNotesTemplatesSlice';
import { useEffect } from 'react';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import ActiveTempNotePermissionModal from './ActiveTempNotePermissionModal';
import DialogAnimate from 'src/components/ui/DialogAnimate';
import closeFill from '@iconify/icons-eva/close-fill';
import { Icon } from '@iconify/react';
import { GetSingleTreatmentNote } from 'src/features/clinical/config/ClinicalApi';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import TemplateSignatureForm from 'src/components/_external-pages/template-form/templateSignatureForm';
import TemplateSignatureFormPrint from 'src/components/_external-pages/template-form/TemplateSignatureFormPrint';
import TemplatePDFPrint from 'src/features/schedules/add-update-appt/appt-forms/appt-template-forms/PrintTemplate/TemplatePDFPrint';
import DynamicFieldNew from 'src/components/_external-pages/template-form/DynamicFieldNew';

// const Transition = React.forwardRef(function Transition(props, ref) {
//   return <Slide direction="up" ref={ref} {...props} />;
// });


const ActiveTempNoteAction = ({ selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openPreview , setOpenPreview] = useState(false);
  const [templateData, setTemplateData] = useState(); 
  const [selectedTemplate, setSelectedTemplate] = useState(); 
  const [loading, setLoading] = useState(false); 

  useEffect(() => {
    if (isConfirm) {
      const deleteObj = {
        id: selectedId,
        type: 'delete',
      };
      dispatch(DeleteTreatmentNote(deleteObj)).then(() => {
        dispatch(handleActiveList(selectedId));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  // const handleOpenPreview = (e) => {
  //   e.preventDefault();
  //   setOpenPreview(true);
  //   setLoading(true);
  //   dispatch(GetSingleTreatmentNote(selectedId))
  //   .unwrap()
  //   .then(({ data: { data } }) => {
  //     if(data){
  //     if (typeof data?.content === 'object' && typeof data?.content !== 'string') {
  //       setSelectedTemplate(data?.content);
  //       setTemplateData(data);
  //     } else {
  //       setSelectedTemplate(JSON.parse(data?.content));
  //       setTemplateData(data);
  //     }
  //   }
  //     setLoading(false);     
  //   });
  // };

  // const handleClosePreview = () => {
  //   setOpenPreview(false);
  //   setMenu(null);
  // };

  // const skeletonView = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]?.map((item) => (
  //   <Grid item xs={12} key={item}>
  //     <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
  //   </Grid>
  // ));

  // const renderSection = useCallback(
  //   (card, index) => {
  //     return (
  //       <Box
  //           sx={{
  //             backgroundColor: '#fff',
  //             padding: 2,
  //             borderRadius: 2,
  //             minWidth: "70%",
  //             maxWidth: { xs: '100%', md: '80%', lg: '60%' },
  //             margin: '1rem auto',
  //             boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  //           }}
  //         >
  //         <DynamicFieldNew
  //           templateData={templateData}
  //           content={selectedTemplate}
  //           preview={true}
  //           // newTemplate={true}
  //           // onAddNewTemplate={true}
  //         />
  //         </Box>
  //     );
  //   },
  //   [selectedTemplate]
  // );

  return (
    <>
      <IconButton
        onClick={(event) => {
          setMenu(event.currentTarget);
        }}
      >
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem 
            onClick={() => {
              window.open(`/preview-template-form/${selectedId}`);
            }}
          // onClick={handleOpenPreview}
          >
          {t('preview')}
          </MenuItem>
          <MenuItem onClick={() => navigate(`/forms/update-treatement-note/${selectedId}`)}>
          {t('edit')}
          </MenuItem>
          <MenuItem
            onClick={() => {
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            {t('archive')}
          </MenuItem>
          {/* <MenuItem
            onClick={() => {
              setOpenModal(true);
              setMenu(null);
            }}
          >
            Permissions
          </MenuItem> */}
          {/* <MenuItem
            onClick={() => {
              setOpenDelete(true);
              // setIsConfirm(true);
              setMenu(null);
            }}
          >
            {t('delete')}
          </MenuItem> */}
        </DropDown>
      )}
      {openDelete && (
        <MuiModal
          text2="Yes"
          text1="No"
          size="xs"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure you want to archive?')}</Typography>
        </MuiModal>
      )}
      {openModal && (
        <ActiveTempNotePermissionModal selectedId={selectedId} open={openModal} close={() => setOpenModal(false)} />
      )}

      {/* <Dialog
        fullScreen
        open={openPreview}
        onClose={handleClosePreview}
        TransitionComponent={Transition}
      >
        <AppBar sx={{ position: 'relative' }}>
          <Toolbar>     
            <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">{templateData?.name}
            </Typography>
            <Button autoFocus color="inherit" onClick={handleClosePreview}>
              <CloseIcon />
            </Button>
          </Toolbar>
        </AppBar>
        <Box>
           {loading ? skeletonView : templateData && renderSection(templateData) }
        </Box>
      </Dialog> */}
    </>
  );
};

export default ActiveTempNoteAction;
