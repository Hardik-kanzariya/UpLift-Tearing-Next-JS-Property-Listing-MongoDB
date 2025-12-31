export const EP = {
  auth: {
    signin: "/auth/signin",
    signup: "/auth/signup",
    signout: "/auth/signout",
  },

  user: {
    profile: "/user/profile",
    update: (id: string) => `/user/update/${id}`,
    updateAvailability: "/user/availability",

  },

  properties: {
    all: "/properties",
    get: (id: string) => `/properties/${id}`,
    add: "/properties",
    update: (id: string) => `/properties/${id}`,
    delete: (id: string) => `/properties/${id}`,
    owner: "/properties/owner/me",
    approve: (id: string) => `/properties/approve/${id}`,
    visibility: "/properties/visibility",
    providerFavorites: "/properties/provider/favorites",
  },
  
  favorites: {
  add: "/user/favorites/add",
  remove: "/user/favorites/remove",
  get: "/user/favorites",
},

 reviews: {
    create: "/reviews", // POST
    getByProperty: (propertyId: string) => `/reviews/${propertyId}`, // GET
    stats: (propertyId: string) => `/reviews/stats/${propertyId}`, // GET
    update: (reviewId: string) => `/reviews/${reviewId}`, // PUT
    delete: (reviewId: string) => `/reviews/${reviewId}`, // DELETE
  },

  services: {
  all: "/services/get-all",
  create: "/services",
  popular: "/services/popular",

  // Correct property-based availability
  getAvailability: (propertyId: string, userTZ: string) =>
  `/services/availability/${propertyId}?userTZ=${userTZ}`,

  // Correct booking endpoint
  book: "/services/book-appointment",

  // Owner updating his availability (user profile)
  updateAvailability: "/user/availability",

  // User fetching their appointments
  myAppointments: "/services/my-appointments",
},

};
