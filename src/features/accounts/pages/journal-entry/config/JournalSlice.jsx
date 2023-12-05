import { toast } from 'react-toastify';
const { createSlice } = require('@reduxjs/toolkit');

const JournalSlice = createSlice({
  name: 'journal',
  initialState: {
    journalItems: [
      {
        key: 1,
        account_id: null,
        debit: null,
        credit: null,
        description: '',
        party_type: '',
        party_id: null,
        cost_center_id: null,
        dimension_type: '',
        dimension_id: null,
        partyList: null,
        dimensionList: null,
      },
      {
        key: 2,
        account_id: null,
        debit: null,
        credit: null,
        description: '',
        party_type: '',
        party_id: null,
        cost_center_id: null,
        dimension_type: '',
        dimension_id: null,
        partyList: null,
        dimensionList: null,
      },
    ],
    accountsList: [],
    partyList: [],
    totalCredit: 0,
    totalDebit: 0,
    JournalList: [],
    changeStatus: false,
    JournalObject: null,
  },
  reducers: {
    handleJournal: (state, { payload }) => {
      const { item, check } = payload;
      if (check === 'add') {
        const newData = [...state.journalItems];
        newData.push({
          key: newData.length + 1,
          account_id: null,
          debit: null,
          credit: null,
          description: '',
          party_type: '',
          party_id: null,
          cost_center_id: null,
          dimension_type: '',
          dimension_id: null,
          partyList: null,
          dimensionList: null,
        });
        state.journalItems = newData;
      } else if (check === 'party_list') {
        const newData = [...state.journalItems];
        newData[item.index].party_list = item.party_list;
        state.journalItems = newData;
      } else if (check === 'remove') {
        let newData = [...state.journalItems];

        const indexToRemove = newData.findIndex((element) => element.key === item.key);
        if (indexToRemove !== -1) {
          newData.splice(indexToRemove, 1);
          state.journalItems = newData;
        }

        state.totalCredit = newData.reduce((total, item) => total + parseFloat(item.credit || 0), 0);
        state.totalDebit = newData.reduce((total, item) => total + parseFloat(item.debit || 0), 0);
      } else if (check === 'debit') {
        const newData = [...state.journalItems];
        newData[item.index].debit = parseFloat(item.debit);
        newData[item.index].credit = 0;

        state.journalItems = newData;

        // newData[item.index + 1].credit = parseFloat(item.debit);
        // newData[item.index + 1].debit = 0;

        state.totalCredit = newData.reduce((total, item) => total + parseFloat(item.credit || 0), 0);
        state.totalDebit = newData.reduce((total, item) => total + parseFloat(item.debit || 0), 0);
      } else if (check === 'credit') {
        const newData = [...state.journalItems];
        newData[item.index].credit = parseFloat(item.credit);
        newData[item.index].debit = 0;

        // newData[item.index + 1].debit = parseFloat(item.credit);
        // newData[item.index + 1].credit = 0;

        state.journalItems = newData;
        state.totalCredit = newData.reduce((total, item) => total + parseFloat(item.credit || 0), 0);
        state.totalDebit = newData.reduce((total, item) => total + parseFloat(item.debit || 0), 0);
      } else if (check === 'account_id') {
        const newData = [...state.journalItems];
        newData[item.index].account_id = item.account_id;
        state.journalItems = newData;
      } else if (check === 'description') {
        const newData = [...state.journalItems];
        newData[item.index].description = item.description;
        state.journalItems = newData;
      } else if (check === 'party_type') {
        const newData = [...state.journalItems];
        newData[item.index].party_type = item.party_type;
        newData[item.index].party_id = null;
        state.journalItems = newData;
      } else if (check === 'party_id') {
        const newData = [...state.journalItems];
        newData[item.index].party_id = item.party_id;
        state.journalItems = newData;
      } else if (check === 'cost_center_id') {
        const newData = [...state.journalItems];
        newData[item.index].cost_center_id = item.cost_center_id;
        state.journalItems = newData;
      } else if (check === 'dimension_type') {
        const newData = [...state.journalItems];
        newData[item.index].dimension_type = item.dimension_type;
        newData[item.index].dimension_id = null;
        state.journalItems = newData;
      } else if (check === 'dimension_id') {
        const newData = [...state.journalItems];
        newData[item.index].dimension_id = item.dimension_id;
        state.journalItems = newData;
      } else if (check === 'business_unit') {
        const newData = [...state.journalItems];
        newData.forEach((item, index) => {
          newData[index].cost_center_id = null; 
          newData[index].dimension_type = '';
          newData[index].dimension_id = null;
        });
        state.journalItems = newData;
        console.log(newData);
      } else if (check === 'clear') {
        state.journalItems = null;
      } else if (check === 'party_list') {
        console.log("list",item.party_list);
        const newData = [...state.journalItems];
        newData[item.index].partyList = item.party_list;
        state.journalItems = newData;
  
      } else if (check === 'dimensionList') {
        console.log("list",item.party_list);
        const newData = [...state.journalItems];
        newData[item.index].dimensionList = item.dimensionList;
        state.journalItems = newData;
      }
      console.log(state.journalItems);
    },
    handleStatus: (state, { payload }) => {
      state.changeStatus = payload;
    },
  },
  extraReducers: {
    ['journal/GetAccountBySearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.accountsList = data.data;
      }
    },
    ['journal/AddJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['journal/ApproveJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['journal/GetAllJournals/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.JournalList = data?.data;
      }
    },
    ['journal/UpdateJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['journal/JournalDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['journal/JournalDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['journal/GetSingleJournal/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.JournalObject = data?.data;
        if (data && data.data && Array.isArray(data.data.items)) {
          state.journalItems = data.data.items.map((item, index) => {
            let party = null;
            let dimension = null;

            if (item.party_type === 'Customer') {
              party = item.customer_information;
            } else if (item.party_type === 'Employee') {
              party = item.employee_information;
            } else if (item.party_type === 'Vendors') {
              party = item.vendor_information;
            }

            if (item.dimension_type === 'Department') {
              dimension = item.department_information;
            } else if (item.dimension_type === 'Location') {
              dimension = item.location_information;
            } else if (item.dimension_type === 'Project') {
              dimension = item.project_information;
            } else if (item.dimension_type === 'Employee') {
              dimension = item.employee_information;
            }

            return {
              key: index + 1,
              account_id: item.account_information,
              debit: item.debit,
              credit: item.credit,
              description: item.description,
              party_type: item.party_type,
              party_id: party,
              cost_center_id: item.cost_center_information,
              dimension_type: item.dimension_type,
              dimension_id: dimension,
              partyList: null,
              dimensionList: null,
            };
          });

          state.totalCredit = data.data.credit;
          state.totalDebit = data.data.debit;
          state.changeStatus = false;
          // toast.success(data.message);
        }
      }
    },
  },
});

export const { handleJournal, handleStatus } = JournalSlice.actions;

export default JournalSlice.reducer;
