// ==========================================================
// GIVING ACCOUNTS
// The Give page shows these cards in this order (Tithes first, then Projects).
// To change a detail, edit the value here. To add another account, copy one block.
// copyable: true adds a "Copy" button next to that value.
// ==========================================================
const givingAccounts = [
  {
    id: 'tithes',
    title: 'Tithes & Offerings',
    description: 'For your regular tithes and offerings.',
    details: [
      { label: 'Account Name', value: 'Assembly of God' },
      { label: 'Bank', value: 'First National Bank (FNB)' },
      { label: 'Branch', value: 'Boom Street' },
      { label: 'Branch Code', value: '221325', copyable: true },
      { label: 'Account Number', value: '50930131938', copyable: true },
      { label: 'Reference', value: 'Your name + "Tithe" or "Offering"' },
    ],
  },
  {
    id: 'projects',
    title: 'Support Specific Projects',
    description: 'Support Missions, Church Projects, Kidszone and Campus Connect.',
    details: [
      { label: 'Account Name', value: 'Cornerstone Projects' },
      { label: 'Bank', value: 'First National Bank (FNB)' },
      { label: 'Branch', value: 'Hayfields' },
      { label: 'Branch Code', value: '221425', copyable: true },
      { label: 'Account Number', value: '62257788889', copyable: true },
      { label: 'Reference', value: 'Your name + the project you are supporting' },
    ],
  },
]

export default givingAccounts
