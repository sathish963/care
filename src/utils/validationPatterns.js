export const ValidationPatterns = {
  userName: {
    regex: /^[a-zA-Z''_-]+(?: [a-zA-Z''_-]+)*$/,
    minLength: 3,
    maxLength: 70,
    message: "Name can only contain letters, apostrophes, hyphens, underscores, and spaces",
    lengthMessage: "User Name should have a minimum of 3 and a maximum of 70 characters",
    helperText: "3-70 characters: letters, apostrophes, hyphens, underscores, and spaces"
  },
  username: {
    regex: /^[a-zA-Z0-9_-]+$/,
    minLength: 3,
    maxLength: 30,
    message: "Username can only contain letters, numbers, underscores, and hyphens",
    lengthMessage: "Username should have a minimum of 3 and a maximum of 30 characters",
    helperText: "3-30 characters: letters, numbers, underscores, and hyphens"
  },
  email: {
    regex: /[a-zA-Z0-9._-]{1,}@[a-zA-Z.-]{2,}[.]{1}[a-zA-Z]{2,50}/,
    minLength: 5,
    maxLength: 100,
    message: "Please enter a valid Email address",
    lengthMessage: "Email should have a minimum of 5 and a maximum of 100 characters",
    helperText: "Enter a valid email address (5-100 characters)"
  },
  password: {
    regex: /^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/,
    minLength: 8,
    maxLength: 16,
    message: "Password must include at least one uppercase letter, one lowercase letter, one number, and one symbol",
    lengthMessage: "Password should have a minimum of 8 and a maximum of 16 characters",
    helperText: "8-16 characters: uppercase, lowercase, number, and symbol required"
  },
  phoneNumber: {
    regex: /^\+\d{1,4}\d{10}$/,
    message: "Please enter a valid phone number with country code and 10 digits",
    helperText: "Select country code and enter 10-digit phone number"
  },
};

export class FieldValidator {
  static validate(value, pattern) {
    if (!value.trim()) {
      return { isValid: false, message: "This field is required" };
    }

    const trimmedValue = value.trim();
    
    if (pattern.minLength && trimmedValue.length < pattern.minLength) {
      return { isValid: false, message: pattern.lengthMessage || pattern.message };
    }
    
    if (pattern.maxLength && trimmedValue.length > pattern.maxLength) {
      return { isValid: false, message: pattern.lengthMessage || pattern.message };
    }

    const isValid = pattern.regex.test(trimmedValue);
    return {
      isValid,
      message: isValid ? undefined : pattern.message
    };
  }

  static validateUserName(value) {
    return this.validate(value, ValidationPatterns.userName);
  }

  static validateUsername(value) {
    return this.validate(value, ValidationPatterns.username);
  }

  static validateEmail(value) {
    return this.validate(value, ValidationPatterns.email);
  }

  static validatePassword(value) {
    return this.validate(value, ValidationPatterns.password);
  }

  static validatePhoneNumber(value) {
    return this.validate(value, ValidationPatterns.phoneNumber);
  }

  static validateConfirmPassword(password, confirmPassword) {
    if (!confirmPassword.trim()) {
      return { isValid: false, message: "Please confirm your password" };
    }

    if (password !== confirmPassword) {
      return { isValid: false, message: "Passwords do not match" };
    }

    return { isValid: true };
  }
}

export default ValidationPatterns;