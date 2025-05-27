import { useState } from 'react';
import { IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useDispatch } from 'react-redux';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const ChartOfAccountsListDropdown = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [menu1, setMenu1] = useState(null);

  const handleDownload = async () => {
    // console.log(accountsTreeList, 'accountsTreeList');
    // const getChildrenRecursive = (children, level = 0) => {
    //   let result = [];
    //   children.forEach((child) => {
    //     result.push({
    //       account: `${'  '.repeat(level)}${child?.account_code} - ${child?.english_name}`,
    //       type: child?.account_category_information?.account_category,
    //       description: child?.description,
    //       acceptPayments: child?.accept_payments ? 'Yes' : 'No',
    //       arabicName: child?.arabic_name,
    //     });
    //     if (child?.children_recursive?.length > 0) {
    //       result = result.concat(getChildrenRecursive(child?.children_recursive, level + 1));
    //     }
    //   });
    //   return result;
    // };
    // let flattenedArray = [];
    // if (accountsTreeList?.length > 0) {
    //   accountsTreeList.forEach((row) => {
    //     flattenedArray.push({
    //       account: `${row?.account_code} - ${row?.english_name}`,
    //       type: row?.account_category_information?.account_category,
    //       description: row?.description,
    //       acceptPayments: row?.accept_payments ? 'Yes' : 'No',
    //       arabicName: row?.arabic_name,
    //     });
    //     if (row?.children_recursive?.length > 0) {
    //       flattenedArray = flattenedArray.concat(getChildrenRecursive(row?.children_recursive, 1));
    //     }
    //   });
    // }
    // const mainTitles = ['Account Name', 'Type', 'Description', 'Accept Payments', 'Arabic Name'];
    // const excelData = [mainTitles];
    // flattenedArray.forEach((item) => {
    //   excelData.push([
    //     item.account,
    //     item.type || '-',
    //     item.description || '-',
    //     item.acceptPayments || '-',
    //     item.arabicName || '-',
    //   ]);
    // });
    // await handleDownloadXLSX(excelData, 'ChartOfAccount');
  };

  return (
    <>
      <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddWidth="6rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem onClick={() => navigate('/accounts/accounts-levels')}>Levels</MenuItem>
        <MenuItem onClick={() => navigate('/accounts/accounts-category')}>Types</MenuItem>
        <MenuItem onClick={() => navigate('/accounts/accounts-settings')}>Settings</MenuItem>
        <MenuItem onClick={() => handleDownload()}>Export as excel</MenuItem>
      </DropDown>
    </>
  );
};

export default ChartOfAccountsListDropdown;
