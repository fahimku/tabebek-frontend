import { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const AccountCategoryListDropdown = ({ displayData }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [menu1, setMenu1] = useState(null);

  const handleDownload = async () => {
    console.log(displayData, 'displayData');
    const getChildrenRecursive = (children, level = 0) => {
      let result = [];
      children.forEach((child) => {
        result.push({
          account: `${'  '.repeat(level)}${child?.account_category} - ${child?.arabic_account_category}`,
          type: child?.parent_category_information?.account_category || 'Parent',
        });
        if (child?.children_recursive?.length > 0) {
          result = result.concat(getChildrenRecursive(child?.children_recursive, level + 1));
        }
      });
      return result;
    };
    let flattenedArray = [];
    if (displayData?.length > 0) {
      displayData.forEach((row) => {
        flattenedArray.push({
          account: `${row?.account_category} - ${row?.arabic_account_category}`,
          type: row?.parent_category_information?.account_category || 'Parent',
        });
        if (row?.children_recursive?.length > 0) {
          flattenedArray = flattenedArray.concat(getChildrenRecursive(row?.children_recursive, 1));
        }
      });
    }
    const mainTitles = ['Account Type', 'Parent Account Type'];
    const excelData = [mainTitles];
    flattenedArray.forEach((item) => {
      excelData.push([item?.account || '', item?.type || '']);
    });
    await handleDownloadXLSX(excelData, 'AccountCategory');
  };

  return (
    <>
      <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddWidth="6rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem onClick={() => handleDownload()}>
          <ListItemIcon>
            <FileDownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>{t('Export as excel')}</ListItemText>
        </MenuItem>
      </DropDown>
    </>
  );
};

export default AccountCategoryListDropdown;
