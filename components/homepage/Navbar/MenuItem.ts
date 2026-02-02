import { Permission } from "@/lib/permission";

export interface MenuItem {
  label: string;
  permission?: Permission;
  href?: string;          // ✅ only leaf nodes
  children?: MenuItem[];
}

export const NAV_MENU: MenuItem[] = [
  /* =======================
     SERVICES
  ======================== */
  {
    label: "Services",
    children: [
      {
        label: "Issue a Claim",
        permission: "ISSUE_CLAIM",
        children: [
          { label: "Medical Claim", href: "/user/issue-claim/medical" },
          { label: "Travel Claim (LTC)", href: "/user/issue-claim/travel" },
          { label: "Education Allowance", href: "/user/issue-claim/education" },
          { label: "Child Education Allowance", href: "/user/issue-claim/education" },
          { label: "TA/DA Claim", href: "/user/issue-claim/tada" },
          { label: "Leave Encashment", href: "/user/issue-claim/leave-encashment" },
          { label: "Mobile Reimbursement", href: "/user/issue-claim/mobile" },
          { label: "Newspaper Reimbursement", href: "/user/issue-claim/newspaper" },
          { label: "Uniform Allowance", href: "/user/issue-claim/uniform" },
          { label: "Briefcase Allowance", href: "/user/issue-claim/briefcase" },
        ],
      },
      {
        label: "Verify a Claim",
        permission: "VERIFY_CLAIM",
        children: [
          { label: "Medical Claims", href: "/admin/verify-claim/medical" },
          { label: "Travel Claims", href: "/admin/verify-claim/travel" },
          { label: "Education Claims", href: "/admin/verify-claim/education" },
          { label: "TA/DA Claims", href: "/admin/verify-claim/tada" },
          { label: "Mobile Bills", href: "/admin/verify-claim/mobile" },
          { label: "Newspaper Bills", href: "/admin/verify-claim/newspaper" },
          { label: "Uniform Claims", href: "/admin/verify-claim/uniform" },
          { label: "Leave Encashment", href: "/admin/verify-claim/leave-encashment" },
          { label: "Special Allowances", href: "/admin/verify-claim/special" },
          { label: "Other Claims", href: "/admin/verify-claim/other" },
        ],
      },
      {
        label: "Approve Claims",
        permission: "APPROVE_CLAIM",
        children: [
          { label: "Pending Medical Claims", href: "/admin/approve-claim/medical" },
          { label: "Pending Travel Claims", href: "/admin/approve-claim/travel" },
          { label: "Pending Education Claims", href: "/admin/approve-claim/education" },
          { label: "Pending TA/DA Claims", href: "/admin/approve-claim/tada" },
          { label: "Rejected Claims Review", href: "/admin/approve-claim/rejected" },
        ],
      },
    ],
  },

  /* =======================
     DIVISION
  ======================== */
  {
    label: "Division",
    children: [
      {
        label: "Finance Division",
        children: [
          { label: "Pay & Accounts", href: "/division/finance/pay-accounts" },
          { label: "Budget & Grants", href: "/division/finance/budget" },
          { label: "Audit & Compliance", href: "/division/finance/audit" },
          { label: "Pension Cell", href: "/division/finance/pension" },
          { label: "PF & NPS", href: "/division/finance/pf-nps" },
          { label: "Bill Processing", href: "/division/finance/bills" },
          { label: "Cash Section", href: "/division/finance/cash" },
          { label: "Internal Audit", href: "/division/finance/internal-audit" },
          { label: "Expenditure Control", href: "/division/finance/expenditure" },
          { label: "Financial Reports", href: "/division/finance/reports" },
        ],
      },
      {
        label: "HR Division",
        children: [
          { label: "Recruitment", href: "/division/hr/recruitment" },
          { label: "Service Records", href: "/division/hr/service-records" },
          { label: "Promotions", href: "/division/hr/promotions" },
          { label: "Transfers & Postings", href: "/division/hr/transfers" },
          { label: "Leave Management", href: "/division/hr/leave" },
          { label: "Disciplinary Cases", href: "/division/hr/disciplinary" },
          { label: "Vigilance", href: "/division/hr/vigilance" },
          { label: "Training & Capacity Building", href: "/division/hr/training" },
          { label: "Performance Appraisal", href: "/division/hr/appraisal" },
          { label: "Retirement Processing", href: "/division/hr/retirement" },
        ],
      },
      {
        label: "Administration",
        children: [
          { label: "Establishment", href: "/division/admin/establishment" },
          { label: "RTI Cell", href: "/division/admin/rti" },
          { label: "Legal Cell", href: "/division/admin/legal" },
          { label: "Parliament Matters", href: "/division/admin/parliament" },
          { label: "Office Orders", href: "/division/admin/orders" },
          { label: "Record Management", href: "/division/admin/records" },
          { label: "Procurement", href: "/division/admin/procurement" },
          { label: "Infrastructure", href: "/division/admin/infrastructure" },
          { label: "Security", href: "/division/admin/security" },
          { label: "Housekeeping", href: "/division/admin/housekeeping" },
        ],
      },
    ],
  },

  /* =======================
     CIRCULARS & TRAININGS
  ======================== */
  {
    label: "Circular Trainings",
    children: [
      {
        label: "Circulars",
        permission: "PUBLISH_CIRCULAR",
        children: [
          { label: "Establishment Circulars", href: "/circulars/establishment" },
          { label: "Finance Circulars", href: "/circulars/finance" },
          { label: "HR Circulars", href: "/circulars/hr" },
          { label: "Vigilance Circulars", href: "/circulars/vigilance" },
          { label: "Policy Updates", href: "/circulars/policy" },
          { label: "Office Memorandums", href: "/circulars/om" },
          { label: "DoPT Orders", href: "/circulars/dopt" },
          { label: "Pay Commission Orders", href: "/circulars/pay-commission" },
          { label: "Leave Rule Updates", href: "/circulars/leave-rules" },
          { label: "General Instructions", href: "/circulars/general" },
        ],
      },
      {
        label: "Trainings",
        permission: "MANAGE_TRAININGS",
        children: [
          {
            label: "Cyber Security",
            children: [
              { label: "Beginner", href: "/trainings/cyber/beginner" },
              { label: "Advanced", href: "/trainings/cyber/advanced" },
            ],
          },
          { label: "Mandatory Trainings", href: "/trainings/mandatory" },
          { label: "Induction Training", href: "/trainings/induction" },
          { label: "Leadership Development", href: "/trainings/leadership" },
          { label: "Finance & Accounts Training", href: "/trainings/finance" },
          { label: "Vigilance Awareness", href: "/trainings/vigilance" },
          { label: "RTI & Legal Training", href: "/trainings/rti-legal" },
          { label: "IT Systems Training", href: "/trainings/it" },
          { label: "Soft Skills Training", href: "/trainings/soft-skills" },
          { label: "Refresher Courses", href: "/trainings/refresher" },
        ],
      },
    ],
  },
];
