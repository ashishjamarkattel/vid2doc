// Mock data for user's past documents
export const mockDocuments = [
  { id: 1, title: "Onboarding Flow: Q3 2024 Update", date: "2 days ago", type: "Technical" },
  { id: 2, title: "How to Reset Password Guide", date: "1 week ago", type: "Customer-Facing" },
  { id: 3, title: "API Endpoint Documentation V1.2", date: "3 weeks ago", type: "Developer" },
  { id: 4, title: "Sales Demo Setup Walkthrough", date: "1 month ago", type: "Internal" },
];

// A mock generated document structure
export const mockGeneratedDocument = {
  title: "Quickstart Guide: New Feature Rollout",
  fileName: "feature_rollout_capture_2024-11-21.mp4",
  type: "Technical",
  steps: [
    { id: 1, title: "Navigate to 'Settings' Menu", description: "The AI detected a click on the navigation menu item labeled 'Settings'.", imageUrl: 'https://placehold.co/800x400/FFCCCC/000000?text=Screenshot+1%3A+Click+Settings' },
    { id: 2, title: "Input 'Jane Doe' into the Name Field", description: "A text input event was captured in the user profile form. This is typically used for profile initialization.", imageUrl: 'https://placehold.co/800x400/CCFFCC/000000?text=Screenshot+2%3A+Name+Input' },
    { id: 3, title: "Select Role as 'Administrator'", description: "A dropdown selection changed the user's role permissions.", imageUrl: 'https://placehold.co/800x400/CCCCFF/000000?text=Screenshot+3%3A+Role+Selection' },
    { id: 4, title: "Finalize by Clicking 'Save Changes'", description: "The final action button was clicked, completing the process.", imageUrl: 'https://placehold.co/800x400/FFFFCC/000000?text=Screenshot+4%3A+Save+Button' },
  ]
};

