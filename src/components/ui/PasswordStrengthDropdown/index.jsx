import React, { useRef, useState } from 'react';
import {
  Popper,
  Paper,
  Typography,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  InputAdornment,
  IconButton,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { t } from 'i18next';

const checkPasswordStrength = (password) => {
  let strength = 0;
  const checks = {
    minLength: password.length >= 8,
    number: /[0-9]/.test(password),
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    specialChar: /[^A-Za-z0-9]/.test(password),
  };

  Object.values(checks).forEach((passed) => {
    if (passed) strength += 20;
  });

  return { strength, checks };
};

const PasswordStrengthDropdown = ({ register, watch, value, onChange, id, label = 'Password' }) => {
  const passwordRef = useRef(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [localPassword, setLocalPassword] = useState('');

  // Handle mode: form vs manual
  const usingForm = Boolean(register && watch);
  const passwordValue = usingForm ? watch('password') || '' : (value ?? localPassword);

  const { strength, checks } = checkPasswordStrength(passwordValue);

  const handleChange = (event) => {
    const val = event.target.value;
    if (!usingForm) {
      onChange ? onChange(val) : setLocalPassword(val);
    }
  };

  return (
    <>
      <TextField
        label={t(label)}
        inputRef={passwordRef}
        required={!id}
        fullWidth
        size="small"
        focused
        type={showPassword ? 'text' : 'password'}
        {...(usingForm
          ? register('password', {
              validate: () => {
                const { strength } = checkPasswordStrength(passwordValue);
                return strength === 100 || t('Password does not meet strength requirements');
              },
            })
          : {
              value: passwordValue,
              onChange: handleChange,
            })}
        onFocus={() => setAnchorEl(passwordRef.current)}
        onBlur={() => setTimeout(() => setAnchorEl(null), 200)}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      <Popper
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        placement="bottom-start"
        style={{
          zIndex: 1300,
          width: anchorEl?.clientWidth || undefined,
        }}
      >
        <Paper sx={{ p: 2, borderRadius: 2, mt: 1, bgcolor: '#f1f1f1' }}>
          <Typography variant="body2" color="text.secondary">
            Strength: {strength}%
          </Typography>
          <LinearProgress
            variant="determinate"
            value={strength}
            sx={{
              height: 6,
              borderRadius: 2,
              my: 1,
              bgcolor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                bgcolor: strength < 60 ? 'error.main' : 'success.main',
              },
            }}
          />
          <Typography variant="subtitle2" mt={1}>
            Password Requirements
          </Typography>
          <List dense>
            <ReqItem label="At least 8 characters." passed={checks.minLength} />
            <ReqItem label="At least 1 number." passed={checks.number} />
            <ReqItem label="At least 1 uppercase letter." passed={checks.uppercase} />
            <ReqItem label="At least 1 lowercase letter." passed={checks.lowercase} />
            <ReqItem label="At least one special character." passed={checks.specialChar} />
          </List>
        </Paper>
      </Popper>
    </>
  );
};

const ReqItem = ({ label, passed }) => (
  <ListItem disablePadding>
    <ListItemIcon>
      {passed ? <CheckCircleIcon sx={{ color: 'green' }} /> : <CancelIcon sx={{ color: 'gray' }} />}
    </ListItemIcon>
    <ListItemText
      primary={<Typography sx={{ color: passed ? 'green' : 'text.secondary', fontSize: 14 }}>{label}</Typography>}
    />
  </ListItem>
);

export default PasswordStrengthDropdown;

// import React, { useRef, useState } from 'react';
// import {
//   Popper,
//   Paper,
//   Typography,
//   LinearProgress,
//   List,
//   ListItem,
//   ListItemIcon,
//   ListItemText,
//   TextField,
//   InputAdornment,
//   IconButton,
// } from '@mui/material';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import CancelIcon from '@mui/icons-material/Cancel';
// import { t } from 'i18next';
// import { Visibility, VisibilityOff } from '@mui/icons-material';

// const checkPasswordStrength = (password) => {
//   let strength = 0;
//   const checks = {
//     minLength: password.length >= 8,
//     number: /[0-9]/.test(password),
//     uppercase: /[A-Z]/.test(password),
//     lowercase: /[a-z]/.test(password),
//     specialChar: /[^A-Za-z0-9]/.test(password),
//   };

//   Object.values(checks).forEach((passed) => {
//     if (passed) strength += 20;
//   });

//   return { strength, checks };
// };

// const PasswordStrengthDropdown = ({ register, watch, id }) => {
//   const passwordRef = useRef(null);

//   const [showPassword, setShowPassword] = useState(true);
//   const [anchorEl, setAnchorEl] = useState(null);

//   const passwordValue = watch('password') || '';
//   const { strength, checks } = checkPasswordStrength(passwordValue);

//   return (
//     <>
//       <TextField
//         label={t('Password')}
//         inputRef={passwordRef}
//         required={!id}
//         fullWidth
//         size="small"
//         focused
//         type={showPassword ? 'text' : 'password'}
//         {...register('password', {
//           validate: () => {
//             if (!id) {
//               const { strength } = checkPasswordStrength(passwordValue);
//               return strength === 100 || t('Password does not meet strength requirements');
//             } else {
//               if (passwordValue?.length > 0) {
//                 const { strength } = checkPasswordStrength(passwordValue);
//                 return strength === 100 || t('Password does not meet strength requirements');
//               }
//             }
//           },
//         })}
//         sx={{
//           fontWeight: 400,
//           fontSize: 16,
//         }}
//         onFocus={() => setAnchorEl(passwordRef.current)}
//         onBlur={() => setTimeout(() => setAnchorEl(null), 200)}
//         InputProps={{
//           endAdornment: (
//             <InputAdornment position="end">
//               <IconButton onClick={() => setShowPassword((prev) => !prev)} edge="end">
//                 {showPassword ? <VisibilityOff /> : <Visibility />}
//               </IconButton>
//             </InputAdornment>
//           ),
//         }}
//       />
//       <Popper
//         open={Boolean(anchorEl)}
//         anchorEl={anchorEl}
//         placement="bottom-start"
//         style={{
//           zIndex: 1300,
//           width: anchorEl?.clientWidth || undefined,
//         }}
//       >
//         <Paper sx={{ p: 2, borderRadius: 2, mt: 1, bgcolor: '#f1f1f1' }}>
//           <Typography variant="body2" color="text.secondary">
//             Strength: {strength}%
//           </Typography>
//           <LinearProgress
//             variant="determinate"
//             value={strength}
//             sx={{
//               height: 6,
//               borderRadius: 2,
//               my: 1,
//               bgcolor: '#e0e0e0',
//               '& .MuiLinearProgress-bar': {
//                 bgcolor: strength < 60 ? 'error.main' : 'success.main',
//               },
//             }}
//           />
//           <Typography variant="subtitle2" mt={1}>
//             Password Requirements
//           </Typography>
//           <List dense>
//             <ReqItem label="At least 8 characters." passed={checks.minLength} />
//             <ReqItem label="At least 1 number." passed={checks.number} />
//             <ReqItem label="At least 1 uppercase letter." passed={checks.uppercase} />
//             <ReqItem label="At least 1 lowercase letter." passed={checks.lowercase} />
//             <ReqItem label="At least one special character." passed={checks.specialChar} />
//           </List>
//         </Paper>
//       </Popper>
//     </>
//   );
// };

// const ReqItem = ({ label, passed }) => (
//   <ListItem disablePadding>
//     <ListItemIcon>
//       {passed ? <CheckCircleIcon sx={{ color: 'green' }} /> : <CancelIcon sx={{ color: 'gray' }} />}
//     </ListItemIcon>
//     <ListItemText
//       primary={<Typography sx={{ color: passed ? 'green' : 'text.secondary', fontSize: 14 }}>{label}</Typography>}
//     />
//   </ListItem>
// );

// export default PasswordStrengthDropdown;
