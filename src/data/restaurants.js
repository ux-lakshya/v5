export const restaurants = [
  {
    id: 1,
    name: "Sakura Sushi & Grill",
    cuisine: "Japanese",
    owner: {
      name: "Yuki Tanaka",
      creditScore: 785,
      email: "yuki.tanaka@sakura.com",
      phone: "+1 (555) 123-4567"
    },
    business: {
      description: "Authentic Japanese sushi and grill restaurant serving fresh fish, traditional ramen, and teppanyaki dishes. Established in 2018, we focus on quality ingredients and authentic preparation methods.",
      address: "123 Cherry Blossom Lane, Downtown, CA 90210",
      coordinates: { lat: 34.0522, lng: -118.2437 }, // Downtown core - Cherry Blossom Lane
      founded: "2018",
      employees: 12
    },
    loan: {
      amount: 250000,
      interestRate: 6.5,
      amountPaid: 75000,
      amountRemaining: 175000,
      repaymentCycle: "Monthly",
      startDate: "2023-01-15",
      term: "5 years"
    },
    documents: {
      bankStatements: {
        latest: "2024-01-15",
        nextExpected: "2024-02-15",
        files: ["bank_statement_jan_2024.xlsx", "bank_statement_dec_2023.xlsx"]
      },
      taxReturns: {
        latest: "2023-04-15",
        nextExpected: "2024-04-15",
        files: ["tax_return_2023.xlsx", "tax_return_2022.xlsx"]
      },
      other: [
        "business_plan.pdf",
        "financial_projections.xlsx",
        "equipment_invoice.pdf",
        "insurance_certificate.pdf"
      ]
    },
    marketData: {
      googleRating: 4.6,
      googleReviews: 342,
      yelpRating: 4.4,
      yelpReviews: 189,
      googleReviewsList: [
        {
          id: 1,
          author: "Sarah M.",
          rating: 5,
          date: "2024-01-20",
          text: "Absolutely amazing sushi! The fish is incredibly fresh and the presentation is beautiful. The staff is friendly and the atmosphere is perfect for both dates and family dinners. Highly recommend the chef's special roll."
        },
        {
          id: 2,
          author: "Michael T.",
          rating: 4,
          date: "2024-01-18",
          text: "Great Japanese restaurant with authentic flavors. The ramen broth is rich and flavorful. Service was a bit slow during peak hours, but the food quality makes up for it."
        },
        {
          id: 3,
          author: "Jennifer L.",
          rating: 5,
          date: "2024-01-15",
          text: "Best sushi in the area! The teppanyaki show is entertaining and the food is delicious. Prices are reasonable for the quality. Will definitely be back!"
        },
        {
          id: 4,
          author: "David K.",
          rating: 4,
          date: "2024-01-12",
          text: "Excellent food and service. The tempura is perfectly crispy and the miso soup is authentic. The restaurant is clean and well-maintained."
        },
        {
          id: 5,
          author: "Lisa R.",
          rating: 5,
          date: "2024-01-10",
          text: "Outstanding experience! The chef's attention to detail is remarkable. Every dish was perfectly prepared and the flavors were incredible. This place is a gem!"
        }
      ],
      yelpReviewsList: [
        {
          id: 1,
          author: "Robert S.",
          rating: 4,
          date: "2024-01-19",
          text: "Solid Japanese restaurant with good sushi quality. The atmosphere is nice and the staff is attentive. Prices are fair for the area."
        },
        {
          id: 2,
          author: "Amanda W.",
          rating: 5,
          date: "2024-01-17",
          text: "Fantastic experience! The sushi is fresh and the presentation is beautiful. The sake selection is impressive and the staff is knowledgeable about pairings."
        },
        {
          id: 3,
          author: "Thomas H.",
          rating: 4,
          date: "2024-01-14",
          text: "Good food and reasonable prices. The bento boxes are a great value and the portions are generous. Service is friendly and efficient."
        },
        {
          id: 4,
          author: "Rachel M.",
          rating: 5,
          date: "2024-01-11",
          text: "Amazing sushi! The fish quality is exceptional and the rolls are creative. The restaurant has a great vibe and the staff is super friendly."
        },
        {
          id: 5,
          author: "Kevin L.",
          rating: 4,
          date: "2024-01-08",
          text: "Very good Japanese restaurant. The ramen is authentic and the sushi is fresh. The place is clean and the service is good."
        }
      ],
      competitors: [
        { 
          name: "Tokyo Bites", 
          rating: 4.3, 
          distance: "0.3 miles",
          address: "145 Sushi Street, Downtown, CA 90210",
          coordinates: { lat: 34.0535, lng: -118.2440 } // Northeast of main restaurant
        },
        { 
          name: "Sushi Express", 
          rating: 4.1, 
          distance: "0.5 miles",
          address: "267 Fish Avenue, Downtown, CA 90210",
          coordinates: { lat: 34.0510, lng: -118.2430 } // Southeast of main restaurant
        },
        { 
          name: "Zen Garden", 
          rating: 4.7, 
          distance: "0.8 miles",
          address: "389 Peace Lane, Downtown, CA 90210",
          coordinates: { lat: 34.0505, lng: -118.2415 } // Southwest of main restaurant
        }
      ]
    }
  },
  {
    id: 2,
    name: "La Trattoria Bella",
    cuisine: "Italian",
    owner: {
      name: "Marco Rossi",
      creditScore: 720,
      email: "marco.rossi@latrattoria.com",
      phone: "+1 (555) 234-5678"
    },
    business: {
      description: "Family-owned Italian restaurant serving traditional pasta, wood-fired pizzas, and authentic Italian wines. Our recipes have been passed down through generations, creating a warm, family atmosphere.",
      address: "456 Olive Street, Downtown, CA 90210",
      coordinates: { lat: 34.0545, lng: -118.2455 }, // North area - Olive Street
      founded: "2015",
      employees: 18
    },
    loan: {
      amount: 180000,
      interestRate: 7.2,
      amountPaid: 45000,
      amountRemaining: 135000,
      repaymentCycle: "Monthly",
      startDate: "2023-03-20",
      term: "4 years"
    },
    documents: {
      bankStatements: {
        latest: "2024-01-20",
        nextExpected: "2024-02-20",
        files: ["bank_statement_jan_2024.xlsx", "bank_statement_dec_2023.xlsx"]
      },
      taxReturns: {
        latest: "2023-04-15",
        nextExpected: "2024-04-15",
        files: ["tax_return_2023.xlsx", "tax_return_2022.xlsx"]
      },
      other: [
        "business_plan.pdf",
        "menu_pricing_analysis.pdf",
        "wine_license.pdf",
        "health_inspection.pdf"
      ]
    },
    marketData: {
      googleRating: 4.8,
      googleReviews: 567,
      yelpRating: 4.6,
      yelpReviews: 234,
      googleReviewsList: [
        {
          id: 1,
          author: "Maria G.",
          rating: 5,
          date: "2024-01-21",
          text: "Authentic Italian cuisine at its finest! The wood-fired pizza has the perfect crispy crust and the pasta is homemade. The wine selection is excellent and the service is impeccable."
        },
        {
          id: 2,
          author: "Anthony R.",
          rating: 4,
          date: "2024-01-19",
          text: "Great family restaurant with traditional Italian dishes. The lasagna is rich and flavorful, and the garlic bread is amazing. Portions are generous and prices are reasonable."
        },
        {
          id: 3,
          author: "Sophia L.",
          rating: 5,
          date: "2024-01-16",
          text: "Absolutely love this place! The atmosphere is warm and inviting, perfect for family dinners. The tiramisu is to die for and the staff makes you feel like family."
        },
        {
          id: 4,
          author: "Carlos M.",
          rating: 4,
          date: "2024-01-13",
          text: "Solid Italian restaurant with good food quality. The risotto is creamy and the chicken parmesan is well-prepared. Service is friendly and attentive."
        },
        {
          id: 5,
          author: "Elena P.",
          rating: 4,
          date: "2024-01-10",
          text: "Very good Italian food with authentic flavors. The pasta dishes are well-executed and the wine pairings are spot-on. Great place for a romantic dinner."
        }
      ],
      yelpReviewsList: [
        {
          id: 1,
          author: "Giuseppe B.",
          rating: 5,
          date: "2024-01-20",
          text: "Fantastic Italian dining experience! The food is authentic and delicious. The wine list is impressive and the service is outstanding. Highly recommend!"
        },
        {
          id: 2,
          author: "Isabella T.",
          rating: 4,
          date: "2024-01-18",
          text: "Good Italian restaurant with traditional recipes. The pizza is authentic and the pasta is al dente. The atmosphere is cozy and the staff is friendly."
        },
        {
          id: 3,
          author: "Marco D.",
          rating: 4,
          date: "2024-01-15",
          text: "Solid Italian restaurant with good food and service. The portions are generous and the flavors are authentic. Great value for the quality."
        },
        {
          id: 4,
          author: "Lucia F.",
          rating: 5,
          date: "2024-01-12",
          text: "Very good Italian cuisine with traditional dishes. The atmosphere is warm and the staff is attentive. The desserts are homemade and delicious."
        },
        {
          id: 5,
          author: "Paolo S.",
          rating: 4,
          date: "2024-01-09",
          text: "Excellent Italian food with authentic flavors. The pasta dishes are well-executed and the wine pairings are spot-on. Great place for a romantic dinner."
        }
      ],
      competitors: [
        { 
          name: "Pasta Palace", 
          rating: 4.2, 
          distance: "0.2 miles",
          address: "478 Noodle Road, Downtown, CA 90210",
          coordinates: { lat: 34.0550, lng: -118.2450 } // North of main restaurant
        },
        { 
          name: "Romano's", 
          rating: 4.4, 
          distance: "0.4 miles",
          address: "512 Italian Way, Downtown, CA 90210",
          coordinates: { lat: 34.0540, lng: -118.2460 } // Northeast of main restaurant
        },
        { 
          name: "Villa Italia", 
          rating: 4.5, 
          distance: "0.6 miles",
          address: "534 Villa Street, Downtown, CA 90210",
          coordinates: { lat: 34.0535, lng: -118.2445 } // East of main restaurant
        }
      ]
    }
  },
  {
    id: 3,
    name: "Spice Garden Indian Cuisine",
    cuisine: "Indian",
    owner: {
      name: "Priya Patel",
      creditScore: 750,
      email: "priya.patel@spicegarden.com",
      phone: "+1 (555) 345-6789"
    },
    business: {
      description: "Authentic Indian restaurant specializing in North and South Indian cuisine. We offer traditional dishes like butter chicken, biryani, dosas, and fresh naan bread. Our spices are imported directly from India.",
      address: "789 Curry Road, Downtown, CA 90210",
      coordinates: { lat: 34.0510, lng: -118.2425 }, // South area - Curry Road
      founded: "2019",
      employees: 15
    },
    loan: {
      amount: 120000,
      interestRate: 6.8,
      amountPaid: 30000,
      amountRemaining: 90000,
      repaymentCycle: "Monthly",
      startDate: "2023-06-10",
      term: "3 years"
    },
    documents: {
      bankStatements: {
        latest: "2024-01-10",
        nextExpected: "2024-02-10",
        files: ["bank_statement_jan_2024.xlsx", "bank_statement_dec_2023.xlsx"]
      },
      taxReturns: {
        latest: "2023-04-15",
        nextExpected: "2024-04-15",
        files: ["tax_return_2023.xlsx", "tax_return_2022.xlsx"]
      },
      other: [
        "business_plan.pdf",
        "spice_import_licenses.pdf",
        "kitchen_equipment_quotes.pdf",
        "employee_handbook.pdf"
      ]
    },
    marketData: {
      googleRating: 4.5,
      googleReviews: 289,
      yelpRating: 4.3,
      yelpReviews: 156,
      googleReviewsList: [
        {
          id: 1,
          author: "Raj K.",
          rating: 5,
          date: "2024-01-22",
          text: "Amazing Indian food! The butter chicken is creamy and flavorful, and the naan bread is perfectly fluffy. The spices are authentic and the portions are generous. Highly recommend!"
        },
        {
          id: 2,
          author: "Priya S.",
          rating: 4,
          date: "2024-01-20",
          text: "Great Indian restaurant with authentic flavors. The biryani is aromatic and the dosas are crispy. Service is friendly and the atmosphere is welcoming."
        },
        {
          id: 3,
          author: "Amit P.",
          rating: 5,
          date: "2024-01-18",
          text: "Best Indian food in the area! The curry dishes are perfectly spiced and the rice is fluffy. The staff is knowledgeable about the menu and very helpful."
        },
        {
          id: 4,
          author: "Neha M.",
          rating: 4,
          date: "2024-01-15",
          text: "Very good Indian cuisine with traditional recipes. The tandoori dishes are well-prepared and the chutneys are delicious. Great value for money."
        },
        {
          id: 5,
          author: "Vikram L.",
          rating: 4,
          date: "2024-01-12",
          text: "Solid Indian restaurant with good food quality. The spices are well-balanced and the service is efficient. The restaurant is clean and well-maintained."
        }
      ],
      yelpReviewsList: [
        {
          id: 1,
          author: "Sunita R.",
          rating: 4,
          date: "2024-01-21",
          text: "Good Indian restaurant with authentic dishes. The curry is flavorful and the naan is fresh. The atmosphere is nice and the staff is friendly."
        },
        {
          id: 2,
          author: "Arjun T.",
          rating: 5,
          date: "2024-01-19",
          text: "Excellent Indian food! The biryani is amazing and the spices are perfectly balanced. The service is outstanding and the prices are reasonable."
        },
        {
          id: 3,
          author: "Meera K.",
          rating: 4,
          date: "2024-01-16",
          text: "Very good Indian cuisine with traditional flavors. The dosas are crispy and the sambar is delicious. Great place for family dinners."
        },
        {
          id: 4,
          author: "Rahul S.",
          rating: 4,
          date: "2024-01-13",
          text: "Solid Indian restaurant with good food and service. The portions are generous and the flavors are authentic. Would definitely visit again."
        },
        {
          id: 5,
          author: "Anjali P.",
          rating: 3,
          date: "2024-01-10",
          text: "Decent Indian food but could be spicier. The service is good and the atmosphere is pleasant. Prices are fair for the quality."
        }
      ],
      competitors: [
        { 
          name: "Taj Mahal", 
          rating: 4.0, 
          distance: "0.4 miles",
          address: "812 Spice Avenue, Downtown, CA 90210",
          coordinates: { lat: 34.0515, lng: -118.2430 } // North of main restaurant
        },
        { 
          name: "Bombay House", 
          rating: 4.2, 
          distance: "0.7 miles",
          address: "845 Bombay Street, Downtown, CA 90210",
          coordinates: { lat: 34.0505, lng: -118.2415 } // Northwest of main restaurant
        },
        { 
          name: "Delhi Palace", 
          rating: 4.1, 
          distance: "1.1 miles",
          address: "878 Delhi Lane, Downtown, CA 90210",
          coordinates: { lat: 34.0495, lng: -118.2400 } // Southwest of main restaurant
        }
      ]
    }
  },
  {
    id: 4,
    name: "Le Bistro Français",
    cuisine: "French",
    owner: {
      name: "Pierre Dubois",
      creditScore: 780,
      email: "pierre.dubois@lebistro.com",
      phone: "+1 (555) 456-7890"
    },
    business: {
      description: "Elegant French bistro offering classic French cuisine including coq au vin, beef bourguignon, and fresh pastries. We provide an authentic Parisian dining experience with imported French wines and cheeses.",
      address: "321 Rue de la Paix, Downtown, CA 90210",
      coordinates: { lat: 34.0530, lng: -118.2410 }, // East area - French Quarter
      founded: "2016",
      employees: 22
    },
    loan: {
      amount: 300000,
      interestRate: 6.0,
      amountPaid: 120000,
      amountRemaining: 180000,
      repaymentCycle: "Monthly",
      startDate: "2022-11-15",
      term: "6 years"
    },
    documents: {
      bankStatements: {
        latest: "2024-01-15",
        nextExpected: "2024-02-15",
        files: ["bank_statement_jan_2024.xlsx", "bank_statement_dec_2023.xlsx"]
      },
      taxReturns: {
        latest: "2023-04-15",
        nextExpected: "2024-04-15",
        files: ["tax_return_2023.xlsx", "tax_return_2022.xlsx"]
      },
      other: [
        "business_plan.pdf",
        "wine_import_licenses.pdf",
        "chef_contracts.pdf",
        "restaurant_renovation_plans.pdf"
      ]
    },
    marketData: {
      googleRating: 4.7,
      googleReviews: 423,
      yelpRating: 4.5,
      yelpReviews: 198,
      googleReviewsList: [
        {
          id: 1,
          author: "Marie L.",
          rating: 5,
          date: "2024-01-23",
          text: "Magnifique! Authentic French cuisine that transports you to Paris. The coq au vin is perfectly prepared with tender chicken and rich wine sauce. The pastries are divine!"
        },
        {
          id: 2,
          author: "Jean-Pierre D.",
          rating: 4,
          date: "2024-01-21",
          text: "Excellent French bistro with traditional dishes. The beef bourguignon is hearty and flavorful, and the wine selection is impressive. Service is elegant and professional."
        },
        {
          id: 3,
          author: "Sophie M.",
          rating: 5,
          date: "2024-01-19",
          text: "Absolutely perfect French dining experience! The escargot is buttery and delicious, and the crème brûlée is heavenly. The atmosphere is romantic and authentic."
        },
        {
          id: 4,
          author: "Pierre R.",
          rating: 4,
          date: "2024-01-16",
          text: "Very good French restaurant with classic dishes. The onion soup is rich and the duck confit is tender. The staff is knowledgeable about French cuisine."
        },
        {
          id: 5,
          author: "Claire B.",
          rating: 4,
          date: "2024-01-13",
          text: "Charming French bistro with authentic flavors. The ratatouille is delicious and the wine pairings are excellent. Great place for a special occasion."
        }
      ],
      yelpReviewsList: [
        {
          id: 1,
          author: "Antoine M.",
          rating: 5,
          date: "2024-01-22",
          text: "Fantastique! The French onion soup is incredible and the steak frites are perfectly cooked. The service is impeccable and the atmosphere is très romantique."
        },
        {
          id: 2,
          author: "Isabelle T.",
          rating: 4,
          date: "2024-01-20",
          text: "Excellent French cuisine with authentic recipes. The bouillabaisse is flavorful and the baguettes are fresh. The wine list features excellent French selections."
        },
        {
          id: 3,
          author: "François L.",
          rating: 4,
          date: "2024-01-17",
          text: "Very good French restaurant with traditional dishes. The cassoulet is hearty and the tarte tatin is delicious. Service is friendly and attentive."
        },
        {
          id: 4,
          author: "Camille S.",
          rating: 5,
          date: "2024-01-14",
          text: "Amazing French dining experience! The foie gras is perfectly prepared and the soufflé is light and fluffy. The staff makes you feel like you're in France."
        },
        {
          id: 5,
          author: "Louis P.",
          rating: 4,
          date: "2024-01-11",
          text: "Solid French restaurant with good food quality. The quiche Lorraine is authentic and the French wines are well-selected. Great atmosphere for dinner."
        }
      ],
      competitors: [
        { 
          name: "Café de Paris", 
          rating: 4.3, 
          distance: "0.3 miles",
          address: "345 French Quarter, Downtown, CA 90210",
          coordinates: { lat: 34.0535, lng: -118.2405 } // Northeast of main restaurant
        },
        { 
          name: "La Maison", 
          rating: 4.1, 
          distance: "0.6 miles",
          address: "367 Maison Street, Downtown, CA 90210",
          coordinates: { lat: 34.0525, lng: -118.2415 } // North of main restaurant
        },
        { 
          name: "Bistro Rouge", 
          rating: 4.4, 
          distance: "0.9 miles",
          address: "389 Rouge Avenue, Downtown, CA 90210",
          coordinates: { lat: 34.0515, lng: -118.2420 } // Northwest of main restaurant
        }
      ]
    }
  },
  {
    id: 5,
    name: "Taco Fiesta Mexicana",
    cuisine: "Mexican",
    owner: {
      name: "Carlos Rodriguez",
      creditScore: 735,
      email: "carlos.rodriguez@tacofiesta.com",
      phone: "+1 (555) 567-8901"
    },
    business: {
      description: "Authentic Mexican restaurant serving traditional tacos, enchiladas, and fresh guacamole. We use family recipes and fresh ingredients to create an authentic Mexican dining experience with a modern twist.",
      address: "654 Fiesta Drive, Downtown, CA 90210",
      coordinates: { lat: 34.0495, lng: -118.2405 }, // Southwest area - Fiesta Drive
      founded: "2020",
      employees: 14
    },
    loan: {
      amount: 95000,
      interestRate: 7.5,
      amountPaid: 20000,
      amountRemaining: 75000,
      repaymentCycle: "Monthly",
      startDate: "2023-08-05",
      term: "3 years"
    },
    documents: {
      bankStatements: {
        latest: "2024-01-05",
        nextExpected: "2024-02-05",
        files: ["bank_statement_jan_2024.xlsx", "bank_statement_dec_2023.xlsx"]
      },
      taxReturns: {
        latest: "2023-04-15",
        nextExpected: "2024-04-15",
        files: ["tax_return_2023.xlsx", "tax_return_2022.xlsx"]
      },
      other: [
        "business_plan.pdf",
        "food_safety_certification.pdf",
        "equipment_financing.pdf",
        "marketing_strategy.pdf"
      ]
    },
    marketData: {
      googleRating: 4.4,
      googleReviews: 198,
      yelpRating: 4.2,
      yelpReviews: 87,
      googleReviewsList: [
        {
          id: 1,
          author: "Maria G.",
          rating: 5,
          date: "2024-01-24",
          text: "¡Excelente! Authentic Mexican food that tastes like home. The tacos al pastor are perfectly seasoned and the guacamole is fresh and creamy. The margaritas are amazing!"
        },
        {
          id: 2,
          author: "Jose L.",
          rating: 4,
          date: "2024-01-22",
          text: "Great Mexican restaurant with traditional flavors. The enchiladas are delicious and the rice and beans are perfectly cooked. Service is friendly and fast."
        },
        {
          id: 3,
          author: "Carmen R.",
          rating: 5,
          date: "2024-01-20",
          text: "Best Mexican food in the area! The carne asada is tender and flavorful, and the tortillas are homemade. The atmosphere is lively and authentic."
        },
        {
          id: 4,
          author: "Miguel T.",
          rating: 4,
          date: "2024-01-17",
          text: "Very good Mexican cuisine with authentic recipes. The chile relleno is perfectly prepared and the salsa is spicy and fresh. Great value for money."
        },
        {
          id: 5,
          author: "Ana S.",
          rating: 4,
          date: "2024-01-14",
          text: "Solid Mexican restaurant with good food quality. The burritos are generous and the chips are crispy. The staff is welcoming and the prices are fair."
        }
      ],
      yelpReviewsList: [
        {
          id: 1,
          author: "Roberto M.",
          rating: 4,
          date: "2024-01-23",
          text: "Good Mexican restaurant with authentic dishes. The tacos are flavorful and the beans are well-seasoned. The atmosphere is casual and family-friendly."
        },
        {
          id: 2,
          author: "Isabella C.",
          rating: 5,
          date: "2024-01-21",
          text: "Amazing Mexican food! The enchiladas are incredible and the mole sauce is rich and complex. The service is outstanding and the margaritas are perfect."
        },
        {
          id: 3,
          author: "Diego P.",
          rating: 4,
          date: "2024-01-18",
          text: "Very good Mexican cuisine with traditional flavors. The tamales are moist and the salsa verde is spicy. Great place for lunch or dinner."
        },
        {
          id: 4,
          author: "Sofia L.",
          rating: 4,
          date: "2024-01-15",
          text: "Solid Mexican restaurant with good food and service. The portions are generous and the flavors are authentic. Would definitely recommend to friends."
        },
        {
          id: 5,
          author: "Luis R.",
          rating: 3,
          date: "2024-01-12",
          text: "Decent Mexican food but could be spicier. The service is good and the atmosphere is pleasant. Prices are reasonable for the quality."
        }
      ],
      competitors: [
        { 
          name: "El Sombrero", 
          rating: 4.0, 
          distance: "0.5 miles",
          address: "678 Sombrero Way, Downtown, CA 90210",
          coordinates: { lat: 34.0505, lng: -118.2410 } // Northeast of main restaurant
        },
        { 
          name: "Mexican Grill", 
          rating: 4.3, 
          distance: "0.8 miles",
          address: "712 Grill Street, Downtown, CA 90210",
          coordinates: { lat: 34.0485, lng: -118.2395 } // Southwest of main restaurant
        },
        { 
          name: "Taco Town", 
          rating: 4.1, 
          distance: "1.2 miles",
          address: "745 Taco Lane, Downtown, CA 90210",
          coordinates: { lat: 34.0515, lng: -118.2420 } // North of main restaurant
        }
      ]
    }
  }
];

