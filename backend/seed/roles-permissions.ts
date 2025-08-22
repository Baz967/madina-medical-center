export const roles = [
  { name: "admin", description: "Full system access" },
  { name: "doctor", description: "Clinical access" },
  { name: "nurse", description: "Nursing access" },
  { name: "frontdesk", description: "Front Desk/Call Center" },
  { name: "patient", description: "Patient/Customer" },
  { name: "hr", description: "Human Resources" }
];

export const permissions = [
  // Example permissions
  { name: "view_emr", roles: ["doctor", "nurse", "admin", "patient"] },
  { name: "edit_emr", roles: ["doctor", "nurse"] },
  { name: "manage_roles", roles: ["admin"] },
  { name: "view_audit_logs", roles: ["admin"] },
  { name: "book_appointment", roles: ["patient", "frontdesk"] },
  { name: "manage_appointments", roles: ["frontdesk", "admin"] },
  // Add more granular permissions...
];