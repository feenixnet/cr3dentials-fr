/**
 * Type definition for the input string validation result
 */
export type ValidationResult = {
  isValid: boolean;
  type: "phone" | "email" | "wallet" | "unknown";
};

/**
 * Validates if a string is a phone number, email address, or wallet address.
 *
 * @param input - The string to validate
 * @returns ValidationResult with the type and validation status
 */
export function validateInputString(input: string): ValidationResult {
  // Trim input to remove any leading/trailing whitespace
  const trimmedInput = input?.trim();

  // Return invalid if input is empty or undefined
  if (!trimmedInput) {
    return { isValid: false, type: "unknown" };
  }

  // Check if input is an email address
  if (isEmailAddress(trimmedInput)) {
    return { isValid: true, type: "email" };
  }

  // Check if input is a phone number
  if (isPhoneNumber(trimmedInput)) {
    return { isValid: true, type: "phone" };
  }

  // Check if input is a wallet address
  if (isWalletAddress(trimmedInput)) {
    return { isValid: true, type: "wallet" };
  }

  // Not a recognized format
  return { isValid: false, type: "unknown" };
}

/**
 * Checks if a string is a valid email address.
 *
 * @param input - The string to check
 * @returns boolean indicating if string is a valid email
 */
function isEmailAddress(input: string): boolean {
  // RFC 5322 compliant email regex, but simplified for most common use cases
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return emailRegex.test(input);
}

/**
 * Checks if a string is a valid phone number.
 * This handles multiple formats including international formats.
 *
 * @param input - The string to check
 * @returns boolean indicating if string is a valid phone number
 */
function isPhoneNumber(input: string): boolean {
  // Remove all non-digit characters except for leading +
  const cleanedInput = input.replace(/(?!^\+)\D/g, "");

  // Check for different phone number formats

  // International format with country code (e.g. +1234567890)
  if (/^\+\d{6,15}$/.test(cleanedInput)) {
    return true;
  }

  // US format (10 digits) without country code
  if (/^\d{10}$/.test(cleanedInput)) {
    return true;
  }

  // E.164 format without + (e.g. 1234567890)
  if (/^\d{6,15}$/.test(cleanedInput)) {
    return true;
  }

  return false;
}

/**
 * Checks if a string is a valid crypto wallet address.
 * Currently supports Ethereum and Bitcoin addresses.
 *
 * @param input - The string to check
 * @returns boolean indicating if string is a valid wallet address
 */
function isWalletAddress(input: string): boolean {
  // Ethereum address: 0x followed by 40 hexadecimal characters
  const ethereumRegex = /^0x[a-fA-F0-9]{40}$/;

  // Bitcoin address formats: P2PKH, P2SH, Bech32 (simplified)
  const bitcoinLegacyRegex = /^[13][a-km-zA-HJ-NP-Z1-9]{25,34}$/;
  const bitcoinSegwitRegex = /^(bc1)[a-zA-HJ-NP-Z0-9]{25,90}$/;

  // Check for Ethereum or Bitcoin address formats
  return (
    ethereumRegex.test(input) ||
    bitcoinLegacyRegex.test(input) ||
    bitcoinSegwitRegex.test(input)
  );
}

/**
 * Helper function to get a standardized form of the input.
 * Useful for processing after validation.
 *
 * @param input - The validated input string
 * @param type - The type of the input
 * @returns Standardized form of the input
 */
export function standardizeInput(
  input: string,
  type: "phone" | "email" | "wallet" | "unknown"
): string {
  if (!input) return "";

  switch (type) {
    case "phone":
      // Standardize to E.164 format where possible
      return input.replace(/\D/g, "").replace(/^([^+])/, "+$1");

    case "email":
      // Convert email to lowercase
      return input.toLowerCase();

    case "wallet":
      // For Ethereum addresses, ensure 0x prefix and consistent case
      if (input.startsWith("0x")) {
        return input.toLowerCase();
      }
      return input;

    default:
      return input;
  }
}
