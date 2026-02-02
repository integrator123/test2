import { UserRole } from "./authcontext";

export interface DummyUser {
  username: string;
  password: string;
  name: string;
  designation: string;
  roles: UserRole[]; // changed from single role to array
}

export const dummyUsers: DummyUser[] = [
  {
    username: "admin",
    password: "admin123",
    name: "System Admin",
    designation: "Administrator",
    roles: ["ADMIN", "USER"], // admin can also act as regular user
  },
  {
    username: "ddo",
    password: "ddo123",
    name: "Finance Officer",
    designation: "DDO",
    roles: ["DDO", "USER"], // DDO can also have user-level access
  },
  {
    username: "user",
    password: "user123",
    name: "Regular Employee",
    designation: "Staff",
    roles: ["USER"], // single role
  },
  {
    username: "manager",
    password: "manager123",
    name: "Project Manager",
    designation: "Manager",
    roles: ["USER", "ADMIN"], // can manage things and also act as user
  },
  {
    username: "hr",
    password: "hr123",
    name: "HR Officer",
    designation: "HR",
    roles: ["USER", "DDO"], // HR may also have finance-related DDO privileges
  },
];
