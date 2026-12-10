
const DEFAULT_ALLOWED_DOMAINS = ["hbplus.fit"];

export function isAllowedEmailDomain(email) {
  if (typeof email !== "string") {
    return false;
  }

  const parts = email.trim().toLowerCase().split("@");

  if (parts.length !== 2 || !parts[0]) {
    return false;
  }

  const configuredDomains =
    process.env.EXPO_PUBLIC_ALLOWED_DOMAINS;

  const allowedDomains = configuredDomains
    ? configuredDomains
        .split(",")
        .map((domain) => domain.trim().toLowerCase())
        .filter(Boolean)
    : DEFAULT_ALLOWED_DOMAINS;

  return allowedDomains.includes(parts[1]);
}

export function getDomainValidationError(email) {
  if (!email || !email.trim()) {
    return "Enter your email address.";
  }

  if (!isAllowedEmailDomain(email)) {
    return "Access restricted. Please login using your official domain email.";
  }

  return "";
}
