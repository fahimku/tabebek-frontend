import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  TextField,
  InputAdornment,
  IconButton,
  Stack,
  Popper,
  Paper,
  Typography
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { t } from 'i18next';

const PasswordInput = ({
  name,
  label,
  value,
  onChange,
  error,
  helperText,
  showStrengthIndicator,
  sx,
  showConfirmPassword,
  confirmPasswordLabel,
  confirmPasswordValue,
  onConfirmPasswordChange,
  confirmPasswordError,
  confirmPasswordHelperText
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPasswordField, setShowConfirmPasswordField] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const handlePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleConfirmPasswordVisibility = () => {
    setShowConfirmPasswordField(!showConfirmPasswordField);
  };

  const handlePasswordFocus = (event) => {
    if (showStrengthIndicator) {
      setAnchorEl(event.currentTarget);
    }
  };

  const handlePasswordBlur = () => {
    setAnchorEl(null);
  };

  return (
    <Stack spacing={2}>
      <TextField
        fullWidth
        size="small"
        focused
        name={name}
        label={label}
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        error={error}
        helperText={helperText}
        sx={sx}
        onFocus={handlePasswordFocus}
        onBlur={handlePasswordBlur}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={handlePasswordVisibility} edge="end">
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {showConfirmPassword && (
        <TextField
          fullWidth
          size="small"
          focused
          name={`${name}_confirm`}
          label={confirmPasswordLabel}
          type={showConfirmPasswordField ? 'text' : 'password'}
          value={confirmPasswordValue}
          onChange={onConfirmPasswordChange}
          error={confirmPasswordError}
          helperText={confirmPasswordHelperText}
          sx={sx}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleConfirmPasswordVisibility} edge="end">
                  {showConfirmPasswordField ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      )}

      {showStrengthIndicator && (
        <Popper
          sx={{ zIndex: 999999, width: "100%" }}
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          placement="bottom-start"
          disablePortal
        >
          <Paper sx={{
            background: '#f9f9f9',
            padding: '10px',
            borderRadius: '4px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          }}>
            <Stack spacing={1} sx={{ pl: 1 }}>
              <Typography
                variant="caption"
                color={/[A-Z]/.test(value) ? 'success.main' : 'text.secondary'}
              >
                • {t("One uppercase letter")}
              </Typography>
              <Typography
                variant="caption"
                color={/[a-z]/.test(value) ? 'success.main' : 'text.secondary'}
              >
                • {t("One lowercase letter")}
              </Typography>
              <Typography
                variant="caption"
                color={/\d/.test(value) ? 'success.main' : 'text.secondary'}
              >
                • {t("One number")}
              </Typography>
              <Typography
                variant="caption"
                color={/[@$!%*?&]/.test(value) ? 'success.main' : 'text.secondary'}
              >
                • {t("One special character")}
              </Typography>
              <Typography
                variant="caption"
                color={value?.length >= 8 ? 'success.main' : 'text.secondary'}
              >
                • {t("At least 8 characters")}
              </Typography>
            </Stack>
          </Paper>
        </Popper>
      )}
    </Stack>
  );
};

PasswordInput.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.bool,
  helperText: PropTypes.string,
  showStrengthIndicator: PropTypes.bool,
  sx: PropTypes.object,
  showConfirmPassword: PropTypes.bool,
  confirmPasswordLabel: PropTypes.string,
  confirmPasswordValue: PropTypes.string,
  onConfirmPasswordChange: PropTypes.func,
  confirmPasswordError: PropTypes.bool,
  confirmPasswordHelperText: PropTypes.string
};

PasswordInput.defaultProps = {
  error: false,
  helperText: '',
  showStrengthIndicator: false,
  sx: {},
  showConfirmPassword: false,
  confirmPasswordLabel: '',
  confirmPasswordValue: '',
  onConfirmPasswordChange: () => { },
  confirmPasswordError: false,
  confirmPasswordHelperText: ''
};

export default PasswordInput;
