export const validatePassword = (value) => {
  const validations = {
    required: !value,
    minLength: value?.length < 8,
    letter: !/[a-zA-Z]/.test(value),
    number: !/[0-9]/.test(value),
    specialChar: !/[@$!%*?&]/.test(value)
  };

  if (validations.required) return "Password is required";
  if (validations.minLength) return "Password must be at least 8 characters";
  if (validations.letter) return "Password must contain at least one letter";
  if (validations.number) return "Password must contain at least one number";
  if (validations.specialChar) return "Password must contain at least one special character (@$!%*?&)";

  return true;
};

export const validateConfirmPassword = (password, confirmPassword) => {
  if (!confirmPassword) return "Confirm Password is required";
  if (confirmPassword !== password) return "Passwords must match";
  return true;
};
