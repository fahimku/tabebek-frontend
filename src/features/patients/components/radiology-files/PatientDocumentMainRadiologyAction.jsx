import { Delete, Download, Edit, MoreVert, Visibility } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react'
import DropDown from 'src/components/ui/DropDown';
import { DeletePatientDocument, GetPatientDocument } from '../../config/PatientApi';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';

const PatientDocumentMainRadiologyAction = ({ row, handleEdit, isConfirm, setLoading, setIsConfirm, body, isCreate, reset }) => {

    const dispatch = useDispatch();

    const [menu, setMenu] = useState(null);

    const [openDelete, setOpenDelete] = useState(false);

    useEffect(() => {
        if (isConfirm) {
            dispatch(DeletePatientDocument(row?.id))
                .unwrap()
                .then((data) => {
                    if (data.status === 200) {
                        setLoading(true)
                        setIsConfirm(false);
                        setOpenDelete(false);

                        dispatch(GetPatientDocument(body)).unwrap().then(({ data }) => {
                            if (data?.success) {
                                setLoading(false)
                            }
                        })
                        reset();
                    }
                });
        }
    }, [isConfirm, isCreate]);

    const handleDownload = async (url, title) => {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            // Try to extract filename from Content-Disposition header
            const contentDisposition = response.headers.get('Content-Disposition');
            let filename = "";
            let extension = "";

            // Helper to extract filename from Content-Disposition
            const getFilenameFromHeader = () => {
                if (!contentDisposition) return null;
                const matches = contentDisposition.match(/filename\*?=(["']?)(.*?)\1/i);
                return matches ? matches[2] : null;
            };

            // Try to get filename from header
            const headerFilename = getFilenameFromHeader();
            if (headerFilename) {
                filename = headerFilename;
                // Decode URI components if present
                filename = decodeURIComponent(filename.replace(/UTF-8''/gi, ''));
            } else {
                // Build filename from title + extension
                const mimeType = response.headers.get('Content-Type')?.split(';')[0];
                const mimeToExt = {
                    'image/jpeg': 'jpg',
                    'image/png': 'png',
                    'application/pdf': 'pdf',
                    'text/plain': 'txt',
                    'application/zip': 'zip',
                    // Add more MIME types as needed
                };

                // Get extension from URL or MIME type
                const urlExtension = url.split('.').pop().split(/[?#]/)[0];
                extension = mimeToExt[mimeType] || urlExtension || 'bin';

                // Sanitize title and build filename
                const sanitizedTitle = title.replace(/[^a-z0-9]/gi, '_').replace(/_+/g, '_');
                filename = `${sanitizedTitle}.${extension}`;
            }

            // Create and trigger download
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = blobUrl;
            link.setAttribute('download', filename);
            document.body.appendChild(link);
            link.click();

            // Cleanup
            document.body.removeChild(link);
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error('Download failed:', error);
            // Consider adding user feedback here
        }
    };
    return (
        <>
            <IconButton
                onClick={(event) => {
                    setMenu(event.currentTarget);
                }}
            >
                <MoreVert />
            </IconButton>
            {menu && (
                <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
                    <MenuItem onClick={() => handleEdit(row)}>
                        <ListItemIcon>
                            <Edit />
                        </ListItemIcon>
                        <ListItemText>Edit</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={() => handleDownload(row?.document, row?.title)}>
                        <ListItemIcon>
                            <Download />
                        </ListItemIcon>
                        <ListItemText>Download</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={() => setOpenDelete(true)} >
                        <ListItemIcon>
                            <Delete />
                        </ListItemIcon>
                        <ListItemText>Delete</ListItemText>
                    </MenuItem>
                    <MenuItem component={"a"} target="_blank" href={row?.document} >
                        <ListItemIcon>
                            <Visibility />
                        </ListItemIcon>
                        <ListItemText>Preview</ListItemText>
                    </MenuItem>

                </DropDown>


            )}

            <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
                <Typography align="center">{t('delete_confirmation_msg')}</Typography>
            </MuiModal>
        </>

    )
}

export default PatientDocumentMainRadiologyAction