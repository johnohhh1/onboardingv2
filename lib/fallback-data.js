// Fallback restaurant data for when database is not available
export const fallbackRestaurants = [
  {
    id: 1,
    name: "Chili's Auburn Hills",
    code: "605",
    location: "Auburn Hills, MI",
    address: "3825 Baldwin Rd, Auburn Hills, MI 48326",
    phone: "(248) 377-2454",
    email: "john.olenski@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "John Olenski"
    },
    stats: {
      totalMembers: 3,
      completed: 1,
      inProgress: 1,
      notStarted: 1,
      avgCompletionTime: 6.2,
      lastActivity: "2 hours ago"
    }
  },
  {
    id: 2,
    name: "Chili's Shelby",
    code: "420",
    location: "Shelby, MI",
    address: "45825 Schoenherr Rd, Shelby Township, MI 48315",
    phone: "(586) 731-1234",
    email: "mike.rodriguez@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Mike Rodriguez"
    },
    stats: {
      totalMembers: 5,
      completed: 2,
      inProgress: 2,
      notStarted: 1,
      avgCompletionTime: 5.8,
      lastActivity: "1 hour ago"
    }
  },
  {
    id: 3,
    name: "Chili's Fort Gratiot",
    code: "330",
    location: "Fort Gratiot, MI",
    address: "4275 24th Ave, Fort Gratiot, MI 48059",
    phone: "(810) 385-5678",
    email: "sarah.johnson@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Sarah Johnson"
    },
    stats: {
      totalMembers: 4,
      completed: 3,
      inProgress: 1,
      notStarted: 0,
      avgCompletionTime: 6.5,
      lastActivity: "30 minutes ago"
    }
  },
  {
    id: 4,
    name: "Chili's O-Mall",
    code: "240",
    location: "O-Mall, MI",
    address: "4000 Baldwin Rd, Auburn Hills, MI 48326",
    phone: "(248) 340-9012",
    email: "lisa.chen@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Lisa Chen"
    },
    stats: {
      totalMembers: 2,
      completed: 1,
      inProgress: 1,
      notStarted: 0,
      avgCompletionTime: 7.0,
      lastActivity: "4 hours ago"
    }
  },
  {
    id: 5,
    name: "Chili's Warren",
    code: "180",
    location: "Warren, MI",
    address: "30642 Van Dyke Ave, Warren, MI 48093",
    phone: "(586) 751-3456",
    email: "bob.wilson@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Bob Wilson"
    },
    stats: {
      totalMembers: 6,
      completed: 4,
      inProgress: 1,
      notStarted: 1,
      avgCompletionTime: 5.2,
      lastActivity: "1 day ago"
    }
  },
  {
    id: 6,
    name: "Chili's Gratiot",
    code: "150",
    location: "Gratiot, MI",
    address: "35950 Gratiot Ave, Clinton Township, MI 48035",
    phone: "(586) 792-7890",
    email: "emma.davis@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Emma Davis"
    },
    stats: {
      totalMembers: 3,
      completed: 2,
      inProgress: 1,
      notStarted: 0,
      avgCompletionTime: 6.8,
      lastActivity: "3 hours ago"
    }
  },
  {
    id: 7,
    name: "Chili's Rochester",
    code: "510",
    location: "Rochester, MI",
    address: "1395 S Rochester Rd, Rochester Hills, MI 48307",
    phone: "(248) 656-1234",
    email: "tom.brown@chilis.com",
    timezone: "America/Detroit",
    settings: {
      manager: "Tom Brown"
    },
    stats: {
      totalMembers: 4,
      completed: 2,
      inProgress: 2,
      notStarted: 0,
      avgCompletionTime: 6.0,
      lastActivity: "2 hours ago"
    }
  }
];

// Fallback team members data
export const fallbackTeamMembers = [
  {
    id: "tm_1",
    name: "John Doe",
    email: "john.doe@email.com",
    phone: "555-0123",
    position: "Server",
    start_date: "2024-07-15",
    status: "IN_PROGRESS",
    priority: "normal",
    restaurant_id: 1,
    checklist_data: {
      "call_offer": { completed: true, completedAt: "2024-07-15T09:00:00Z" },
      "start_date_overview": { completed: true, completedAt: "2024-07-15T09:30:00Z" },
      "zoom_app": { completed: true, completedAt: "2024-07-15T10:00:00Z" },
      "krow_hire": { completed: true, completedAt: "2024-07-15T10:30:00Z" },
      "new_hire_app": { completed: true, completedAt: "2024-07-15T11:00:00Z" },
      "oracle_offer": { completed: true, completedAt: "2024-07-15T11:30:00Z" },
      "person_number": { completed: false, personNumber: "12345678" },
      "onboarding_journey": { completed: false },
      "schedule_vfdo": { completed: true, vfdoDate: "2024-07-20", vfdoTime: "09:00" },
      "i9_documents": { completed: true, completedAt: "2024-07-15T14:00:00Z" },
      "headphones_phone": { completed: true, completedAt: "2024-07-15T14:30:00Z" },
      "dress_code": { completed: true, completedAt: "2024-07-15T15:00:00Z" },
      "verify_onboarding": { completed: false },
      "assign_job_code": { completed: false }
    },
    notes: [
      { id: 1, content: "Great attitude, picks up quickly", type: "SUCCESS", timestamp: "1 hour ago" },
      { id: 2, content: "Needs more practice with POS system", type: "REMINDER", timestamp: "3 hours ago" }
    ]
  }
]; 