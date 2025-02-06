import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';

const InsuranceSlice = createSlice({
  name: 'insurance',
  initialState: {
    insuranceCompaniesList: [],
    searchCustomerList: [],
    tpaList: [],
    businessUnitList: [],
    buPaymentTermsList: [],
    viewSingleInsuranceCompany: {},
    viewSingleCustomer: {},
    insuranceClassesList: [],
    viewSingleInsuranceClass: {},
    insuranceActiveServicesList: [],
    insuranceArchivedServicesList: [],
    insuranceActivePackagesList: [],
    insuranceArchivedPackagesList: [],
    insuranceDashboardObj: {},

    payersFilters: {
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    singlePayerObject: null,
  },
  reducers: {
    handlePayersFilters: (state, action) => {
      state.payersFilters[action.payload.check] = action.payload.value;
    },
    handleResetFilters: (state) => {
      state.payersFilters = {
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleSinglePayerObject: (state, action) => {
      state.singlePayerObject = action.payload;
    },
    GetSingleCustomer: (state, action) => {
      state.viewSingleCustomer = action.payload;
    },
    handleViewSingleInsurance: (state, { payload }) => {
      state.viewSingleInsuranceCompany = payload;
    },
    // HandleChangeInsuranceActiveServicesOfPackages: (state, { payload }) => {
    //   let active = [...state.insuranceActivePackagesList];
    //   active[payload.index][payload.check] = payload.value;
    //   state.insuranceActivePackagesList = active;
    // },

    handlePackageAction: (state, { payload }) => {
      if (payload.check === 'Active') {
        const newArr = [...state.insuranceActivePackagesList];

        if (payload.index >= 0 && payload.index < newArr.length) {
          const addItem = newArr[payload.index];
          newArr.splice(payload.index, 1);

          state.insuranceActivePackagesList = newArr;
          state.insuranceArchivedPackagesList = [
            ...(state.insuranceArchivedPackagesList || []),
            {
              ...addItem,
              services: addItem?.services?.map((i) => {
                return {
                  ...i,
                  status: 'Archived',
                };
              }),
              status: 'Archived',
            },
          ];
        }
      } else {
        const newArr = [...state.insuranceArchivedPackagesList];

        if (payload.index >= 0 && payload.index < newArr.length) {
          const addItem = newArr[payload.index];
          newArr.splice(payload.index, 1);

          state.insuranceArchivedPackagesList = newArr;
          state.insuranceActivePackagesList = [
            ...(state.insuranceActivePackagesList || []),
            {
              ...addItem,
              services: addItem?.services?.map((i) => {
                return {
                  ...i,
                  status: 'Active',
                };
              }),
              status: 'Active',
            },
          ];
        }
      }
    },
    HandleChangeInsuranceActiveServicesOfPackages: (state, { payload }) => {      
      var arr = [...state.insuranceActivePackagesList];
      const pkgIndex = arr?.findIndex((item) => item?.id === payload.pkgId);

      if (payload.check === 'add') {
        const newObj = { ...payload.selectedItem, quantity: 1 };
        arr.push(newObj);
        state.insuranceActivePackagesList = arr;
      } else if (payload?.check === 'price') {
        var serviceArr = [...state.insuranceActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].price = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);
        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount =
          payload.newValue * serviceArr[payload.index].quantity - newDiscountAmt || 0;

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.insuranceActivePackagesList[pkgIndex].price = pakNetAmt;
        state.insuranceActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'qty') {
        var arr = [...state.insuranceActivePackagesList];
        var qtyValue = payload?.newValue > 0 ? Number(payload?.newValue) : 1;
        var newNet = 0;
        arr[payload?.index].services?.map((i) => {
          newNet += qtyValue * i.net_amount;
        });
        arr[payload?.index].quantity = qtyValue;
        arr[payload?.index].price = newNet;
        state.insuranceActivePackagesList = arr;
      } else if (payload?.check === 'discountType') {
        var serviceArr = [...state.insuranceActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount_type = payload.newValue;
      } else if (payload?.check === 'disc') {
        var serviceArr = [...state.insuranceActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount_amount = newDiscountAmt;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (newDiscountAmt || 0);

        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.insuranceActivePackagesList[pkgIndex].price = pakNetAmt;
        state.insuranceActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'discAmt') {
        var serviceArr = [...state.insuranceActivePackagesList[pkgIndex].services];
        serviceArr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, payload.quantity, payload.price);
        serviceArr[payload.index].discount = newDiscount;
        serviceArr[payload.index].net_amount = payload.quantity * payload.price - (payload.newValue || 0);
        let pakNetAmt = 0;
        serviceArr.forEach(({ net_amount }) => {
          pakNetAmt += Number(net_amount);
        });

        state.insuranceActivePackagesList[pkgIndex].price = pakNetAmt;
        state.insuranceActivePackagesList[pkgIndex].services = serviceArr;
      } else if (payload?.check === 'updateList') {
        state.insuranceActivePackagesList = payload.newList;
      } else if (payload?.check === 'delete') {
        state.insuranceActivePackagesList = arr.filter((item) => item?.id !== payload.id);
      } else if (payload?.check === 'checkedList') {
        state.checkedPackageServicesList = payload.newList;
      } else if (payload?.check === 'applyPkgFilter') {
        var checkedArr = [...state.checkedPackageServicesList];
        checkedArr?.map((item) => {
          var maxDisc = item?.max_discount || item?.service_information?.max_discount;
          var index = arr.findIndex((i) => i?.id === item?.id);
          if (index !== -1) {
            if (payload.fieldType === '%') {
              var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= maxDisc) {
                arr[index].net_amount = item?.price - (discAmtValue || 0);
                arr[index].discount = payload.discFieldValue;
                arr[index].discount_amount = discAmtValue;
              }
            } else {
              var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= item?.max_discount_amount) {
                arr[index].net_amount = item?.price - payload.discFieldValue;
                arr[index].discount = discValue;
                arr[index].discount_amount = payload.discFieldValue;
              }
            }
          }
        });
        state.selectedRoleServices = arr;
      }
      else if (payload?.check === 'childPrice') {
        const packageIndex = arr.findIndex((pkg) => pkg.id === payload.pkgId);
      
        if (packageIndex !== -1) {
          const packageData = { ...arr[packageIndex] };
          const serviceIndex = packageData.services.findIndex(
            (service) => service.id === payload.childpkgId
          );          
      
          if (serviceIndex !== -1) {
            const updatedService = { ...packageData.services[serviceIndex] };
      
            // Find and update the specific `test_investigation` price
            updatedService.lab_investigation = updatedService.lab_investigation.map((labItem) => {
              return {
                ...labItem,
                test_investigation: labItem.test_investigation.map((investigation) => {
                  if (investigation.id === payload.testInvestigationId) { 
                    return {
                      ...investigation,
                      price: payload.newValue,
                      net_amount: payload.newValue * (1 - (investigation.discount / 100))
                    };
                  }
                  return investigation;
                })
              };
            });            
      
            // Recalculate the total price of all `test_investigation` items
            const totalChildPrice = updatedService.lab_investigation.reduce((total, labItem) => {
              const labTotal = labItem.test_investigation.reduce((labTotal, investigation) => {
                return labTotal + investigation.price;
              }, 0);
              return total + labTotal;
            }, 0);
      
            // Update the parent service price based on total child prices
            updatedService.price = totalChildPrice;
            
            // Recalculate net amount for the updated service
            updatedService.net_amount = totalChildPrice * updatedService.quantity - updatedService.discount_amount;
      
            // Update parent package price by summing all services' net amounts
            let parentNetAmount = 0;
            packageData.services.forEach((service, idx) => {
              parentNetAmount += idx === serviceIndex ? updatedService.net_amount : service.net_amount;
            });
      
            // Assign the updated service back to the services array
            packageData.services[serviceIndex] = updatedService;
      
            // Update the parent package price
            packageData.price = parentNetAmount;
      
            // Assign the updated package back to the list
            arr[packageIndex] = packageData;
          }
      
          // Update state with the modified array
          state.insuranceActivePackagesList = arr;
        }
      }
      else if (payload?.check === 'childDisc') {
        const packageIndex = arr.findIndex((pkg) => pkg.id === payload.pkgId);
      
        if (packageIndex !== -1) {
          const packageData = { ...arr[packageIndex] };
          const serviceIndex = packageData.services.findIndex(
            (service) => service.id === payload.childpkgId
          );
      
          if (serviceIndex !== -1) {
            const updatedService = { ...packageData.services[serviceIndex] };
      
            // Find and update the specific `test_investigation` discount
            updatedService.lab_investigation = updatedService.lab_investigation.map((labItem) => {
              return {
                ...labItem,
                test_investigation: labItem.test_investigation.map((investigation) => {
                  if (investigation.id === payload.testInvestigationId) {
                    let newDiscountAmt;
                    if (investigation.discount_type === '%') {
                      newDiscountAmt = payload.newValue / 100 * investigation.price;
                    } else {
                      newDiscountAmt = payload.newValue;
                    }
      
                    return {
                      ...investigation,
                      discount: payload.newValue,
                      discount_amount: newDiscountAmt,
                      net_amount: investigation.price - newDiscountAmt
                    };
                  }
                  return investigation;
                })
              };
            });
      
            // Recalculate the total price and discount for the updated service
            const totalChildPrice = updatedService.lab_investigation.reduce((total, labItem) => {
              const labTotal = labItem.test_investigation.reduce((labTotal, investigation) => {
                return labTotal + investigation.price;
              }, 0);
              return total + labTotal;
            }, 0);
      
            const totalDiscountAmount = updatedService.lab_investigation.reduce((total, labItem) => {
              const labTotalDiscount = labItem.test_investigation.reduce((labTotalDiscount, investigation) => {
                return labTotalDiscount + (investigation.discount_amount || 0);
              }, 0);
              return total + labTotalDiscount;
            }, 0);
      
            // Update parent service price and discount
            updatedService.price = totalChildPrice;
            updatedService.discount_amount = totalDiscountAmount;
            updatedService.net_amount = totalChildPrice * updatedService.quantity - totalDiscountAmount;
      
            // Update parent package price by summing all services' net amounts
            let parentNetAmount = 0;
            packageData.services.forEach((service, idx) => {
              parentNetAmount += idx === serviceIndex ? updatedService.net_amount : service.net_amount;
            });
      
            // Assign the updated service back to the services array
            packageData.services[serviceIndex] = updatedService;
      
            // Update the parent package price
            packageData.price = parentNetAmount;
      
            // Assign the updated package back to the list
            arr[packageIndex] = packageData;
          }
      
          // Update state with the modified array
          state.insuranceActivePackagesList = arr;
        }
      } 
      else if (payload?.check === 'childDiscountType') {
        const packageIndex = arr.findIndex((pkg) => pkg.id === payload.pkgId);
        
        if (packageIndex !== -1) {
          const packageData = { ...arr[packageIndex] };
          const serviceIndex = packageData.services.findIndex(
            (service) => service.id === payload.childpkgId
          );
      
          if (serviceIndex !== -1) {
            const updatedService = { ...packageData.services[serviceIndex] };
      
            // Update discount type in `test_investigation`
            updatedService.lab_investigation = updatedService.lab_investigation.map((labItem) => {
              return {
                ...labItem,
                test_investigation: labItem.test_investigation.map((investigation) => {
                  if (investigation.id === payload.testInvestigationId) {
                    return {
                      ...investigation,
                      discount_type: payload.newValue
                    };
                  }
                  return investigation;
                })
              };
            });
      
            // Assign the updated service back to the services array
            packageData.services[serviceIndex] = updatedService;
      
            // Assign the updated package back to the list
            arr[packageIndex] = packageData;
          }
      
          // Update state with the modified array
          state.insuranceActivePackagesList = arr;
        }
      }
      else if (payload?.check === 'childDiscAmt') {
        const packageIndex = arr.findIndex((pkg) => pkg.id === payload.pkgId);
      
        if (packageIndex !== -1) {
          const packageData = { ...arr[packageIndex] };
          const serviceIndex = packageData.services.findIndex(
            (service) => service.id === payload.childpkgId
          );
      
          if (serviceIndex !== -1) {
            const updatedService = { ...packageData.services[serviceIndex] };
      
            // Find and update the specific `test_investigation` discount amount
            updatedService.lab_investigation = updatedService.lab_investigation.map((labItem) => {
              return {
                ...labItem,
                test_investigation: labItem.test_investigation.map((investigation) => {
                  if (investigation.id === payload.testInvestigationId) {
                    let newDiscount = 0;
                    if (investigation.discount_type === '%') {
                      // Calculate discount percentage if `discount_type` is %
                      newDiscount = (payload.newValue / investigation.price) * 100;
                    } else {
                      newDiscount = payload.newValue;
                    }
      
                    return {
                      ...investigation,
                      discount_amount: payload.newValue,
                      discount: newDiscount,
                      net_amount: investigation.price - payload.newValue
                    };
                  }
                  return investigation;
                })
              };
            });
      
            // Recalculate the total price and discount amount for the updated service
            const totalChildPrice = updatedService.lab_investigation.reduce((total, labItem) => {
              const labTotal = labItem.test_investigation.reduce((labTotal, investigation) => {
                return labTotal + investigation.price;
              }, 0);
              return total + labTotal;
            }, 0);
      
            const totalDiscountAmount = updatedService.lab_investigation.reduce((total, labItem) => {
              const labTotalDiscount = labItem.test_investigation.reduce((labTotalDiscount, investigation) => {
                return labTotalDiscount + (investigation.discount_amount || 0);
              }, 0);
              return total + labTotalDiscount;
            }, 0);
      
            // Update parent service price and discount
            updatedService.price = totalChildPrice;
            updatedService.discount_amount = totalDiscountAmount;
            updatedService.net_amount = totalChildPrice * updatedService.quantity - totalDiscountAmount;
      
            // Update parent package price by summing all services' net amounts
            let parentNetAmount = 0;
            packageData.services.forEach((service, idx) => {
              parentNetAmount += idx === serviceIndex ? updatedService.net_amount : service.net_amount;
            });
      
            // Assign the updated service back to the services array
            packageData.services[serviceIndex] = updatedService;
      
            // Update the parent package price
            packageData.price = parentNetAmount;
      
            // Assign the updated package back to the list
            arr[packageIndex] = packageData;
          }
      
          // Update state with the modified array
          state.insuranceActivePackagesList = arr;
        }
      }
    },

    handlePayersSelectedServices: (state, { payload }) => {
      var arr = [...state.insuranceActiveServicesList];
      if (payload.check === 'add') {
        arr.push({
          ...payload.selectedItem,
          discount_type: '%', 
          service_id: payload.selectedItem?.id,
        });
        state.insuranceActiveServicesList = arr;
      } else if (payload?.check === 'other_code') {
        arr[payload?.index].other_code = payload?.newValue;
      } else if (payload?.check === 'nphies_code') {
        arr[payload?.index].nphies_code = payload?.newValue;
      } else if (payload?.check === 'price') {
        arr[payload.index].price = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.disc, 1, payload.newValue);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = Number(payload.newValue) - (newDiscountAmt || 0);
        state.insuranceActiveServicesList = arr;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.insuranceActiveServicesList || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.insuranceActiveServicesList = arr;
      } else if (payload?.check === 'disc') {
        arr[payload.index].discount = payload.newValue;
        var newDiscountAmt = getDiscountAmount(payload?.newValue, 1, payload.price);
        arr[payload.index].discount_amount = newDiscountAmt;
        arr[payload.index].net_amount = payload.price - (newDiscountAmt || 0);

        state.insuranceActiveServicesList = arr;
      } else if (payload?.check === 'discAmt') {
        arr[payload.index].discount_amount = payload.newValue;
        var newDiscount = getDiscountPercent(payload?.newValue, 1, payload.price);
        arr[payload.index].discount = newDiscount;
        arr[payload.index].net_amount = payload.price - (payload.newValue || 0);

        state.insuranceActiveServicesList = arr;
      } else if (payload?.check === 'delete') {
        const newItem = arr[payload.index];
        newItem.status = 'Archived';
        state.insuranceArchivedServicesList.push(newItem);

        state.insuranceActiveServicesList = arr.filter((_, i) => {
          return i !== payload.index;
        });
      } else if (payload?.check === 'restore') {
        const arr = [...state.insuranceArchivedServicesList];
        const newItem = arr[payload.index];
        newItem.status = 'Active';
        state.insuranceActiveServicesList.push(newItem);
        state.insuranceArchivedServicesList = arr.filter((_, i) => {
          return i !== payload.index;
        });
      } else if (payload?.check === 'checkedList') {
        state.insuranceActiveServicesList = payload.newList;
      } else if (payload?.check === 'updateList') {
        state.insuranceActiveServicesList = payload.newList;
      } else if (payload?.check === 'applyFilter') {
        var checkedArr = [...state.insuranceActiveServicesList];
        checkedArr?.map((item) => {
          var maxDisc = item?.max_discount || item?.service_information?.max_discount;
          var index = arr.findIndex((i) => i?.id === item?.id);
          if (index !== -1) {
            if (payload.fieldType === '%') {
              var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= maxDisc) {
                arr[index].net_amount = item?.price - (discAmtValue || 0);
                arr[index].discount = payload.discFieldValue;
                arr[index].discount_amount = discAmtValue;
              }
            } else {
              var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);
              if (payload.discFieldValue <= item?.max_discount_amount) {
                arr[index].net_amount = item?.price - payload.discFieldValue;
                arr[index].discount = discValue;
                arr[index].discount_amount = payload.discFieldValue;
              }

              // if (payload.newPrice > 0) {
              //   if (payload.fieldType === '%') {
              //     var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, payload.newPrice);

              //     if (payload.discFieldValue <= maxDisc) {
              //       arr[index].price = payload.newPrice;
              //       arr[index].discount = payload.discFieldValue;
              //       arr[index].discount_amount = discAmtValue;
              //     }
              //   } else {
              //     var discValue = getDiscountPercent(payload.discFieldValue, 1, payload.newPrice);
              //     console.log(payload.newPrice, discValue, payload.discFieldValue);

              //     if (payload.discFieldValue <= item?.max_discount_amount) {
              //       arr[index].price = payload.newPrice;
              //       arr[index].discount = discValue;
              //       arr[index].discount_amount = payload.discFieldValue;
              //     }
              //   }
              // } else {
              //   if (payload.fieldType === '%') {
              //     var discAmtValue = getDiscountAmount(payload.discFieldValue, 1, item?.price);

              //     if (payload.discFieldValue <= maxDisc) {
              //       arr[index].price = item?.price;
              //       arr[index].discount = payload.discFieldValue;
              //       arr[index].discount_amount = discAmtValue;
              //     }
              //   } else {
              //     var discValue = getDiscountPercent(payload.discFieldValue, 1, item?.price);

              //     if (payload.discFieldValue <= item?.max_discount_amount) {
              //       arr[index].price = item?.price;
              //       arr[index].discount = discValue;
              //       arr[index].discount_amount = payload.discFieldValue;
              //     }
              //   }
              // }
            }
          }
        });
        state.insuranceActiveServicesList = arr;
      } else if (payload.check === 'invPrice') {
        state.insuranceActiveServicesList = payload.data;
      } else {
        arr[payload.index][payload.check] = payload.newValue;
        state.insuranceActiveServicesList = arr;
      }
    },
    HandleInsuranceActivePackagesList: (state, { payload }) => {
      let active = [...state.insuranceActivePackagesList];
      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          const obj = { ...payload.item };
          obj.services =
            obj?.services &&
            obj?.services.length > 0 &&
            obj.services.map((item) => {
              return { ...item, discount_type: item?.discount_type || '%' };
            });
          active.push(obj);
        } else {
          active[index].quantity++;
        }
        state.insuranceActivePackagesList = active;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.insuranceArchivedPackagesList.push(item);
          }
        });
        state.insuranceActivePackagesList = filteredList;
      } else {
        // console.log('approval_status', approval_status)
        active[payload.index][payload.check] = payload.newValue;
        state.insuranceActivePackagesList = active;
      }
    },
    HandleInsuranceActiveServicesList: (state, { payload }) => {
      let active = [...state.insuranceActiveServicesList];
      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          active.push({ ...payload.item, discount_type: '%' });
        } else {
          active[index].quantity++;
        }
        state.insuranceActiveServicesList = active;
      } else if (payload.check === 'other_code') {
        active[payload.index].other_code = payload.newValue;
      } else if (payload.check === 'nphis_code') {
        active[payload.index].nphies_code = payload.newValue;
      } else if (payload.check === 'price') {
        active[payload.index].price = payload.newValue;
      } else if (payload.check === 'discount') {
        active[payload.index].discount = payload.newValue;
      } else if (payload.check === 'total') {
        active[payload.index].net_amount = payload.newValue;
      } else if (payload.check === 'discount_amount') {
        active[payload.index].discount_amount = payload.newValue;
      } else if (payload?.check === 'discType') {
        var arr = [...(state?.insuranceActiveServicesList || [])];
        arr[payload?.index].discount_type = payload?.value;
        state.insuranceActiveServicesList = arr;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.insuranceArchivedServicesList.push(item);
          }
        });
        state.insuranceActiveServicesList = filteredList;
      }
    },
    HandleInsuranceArchivedServicesList: (state, { payload }) => {
      if (payload.check === 'restore') {
        state.insuranceActiveServicesList = [...state.insuranceActiveServicesList, payload.selectedItem];
        let newArchived = state.insuranceArchivedServicesList.filter((item) => item.id !== payload.selectedItem.id);
        state.insuranceArchivedServicesList = newArchived;
      }
    },
  },
  extraReducers: {
    // israil gulzar added

    ['insurance/GetInsuranceCompany/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    // --------------
    ['insurance/AssignInsuranceCreditorServices/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/GetInsuranceCompanies/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceCompaniesList = data;
      }
    },
    ['insurance/GetSearchCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchCustomerList = data?.data;
      }
    },
    ['insurance/GetTpa/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tpaList = data?.data;
      }
    },
    ['insurance/AddPayersCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleInsuranceCompany = data;
        toast.success(data?.message);
      }
    },
    ['insurance/UpdateInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/DeleteInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/RestoreInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitList = data;
      }
    },
    ['insurance/GetBUPaymentTerms/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buPaymentTermsList = data?.data;
      }
    },
    ['insurance/ViewInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleInsuranceCompany = data;
      }
    },
    // insurance classe slice

    ['insurance/GetInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceClassesList = data;
      }
    },
    ['insurance/AddInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/UpdateInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/DeleteInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/DeleteInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/AssignInsuranceCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // insurance company services slices

    ['insurance/GetInsuranceActiveServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        const archivedS = [];
        const activeS = data.filter((value) => {
          if (value.status === 'Active') {
            return value;
          } else {
            archivedS.push(value);
          }
        });
        state.insuranceActiveServicesList = activeS;
        state.insuranceArchivedServicesList = archivedS;
      }
    },
    ['insurance/GetInsuranceArchivedServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.insuranceArchivedServicesList = data;
      }
    },
    ['insurance/AddUpdateInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/InsuranceDashboardApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceDashboardObj = data?.data;
      }
    },
    ['insurance/InsuranceCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const active = [];
        const archived = data.data.filter((v) => {
          if (v.status !== 'Archived') {
            active.push(v);
          } else {
            return v;
          }
        });
        state.insuranceArchivedPackagesList = archived;
        state.insuranceActivePackagesList = active;
      }
    },
  },
});

export const {
  GetSingleCustomer,
  HandleInsuranceActiveServicesList,
  HandleInsuranceArchivedServicesList,
  handlePackageAction,
  handleViewSingleInsurance,
  handlePayersFilters,
  handleResetFilters,
  HandleInsuranceActivePackagesList,
  HandleChangeInsuranceActiveServicesOfPackages,
  handlePayersSelectedServices,
  handleSinglePayerObject,
} = InsuranceSlice.actions;

export default InsuranceSlice.reducer;
