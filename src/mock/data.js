export const farmers = [
  {
    id: 1,
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '+1-555-0101',
    location: 'Green Valley Farm',
    landSize: '50 acres',
    joinedDate: '2023-01-15'
  },
  {
    id: 2,
    name: 'Maria Garcia',
    email: 'maria.garcia@email.com',
    phone: '+1-555-0102',
    location: 'Sunset Ranch',
    landSize: '75 acres',
    joinedDate: '2023-02-20'
  },
  {
    id: 3,
    name: 'David Johnson',
    email: 'david.johnson@email.com',
    phone: '+1-555-0103',
    location: 'Hilltop Farm',
    landSize: '40 acres',
    joinedDate: '2023-03-10'
  },
  {
    id: 4,
    name: 'Sarah Williams',
    email: 'sarah.williams@email.com',
    phone: '+1-555-0104',
    location: 'River Bend Farm',
    landSize: '60 acres',
    joinedDate: '2023-04-05'
  },
  {
    id: 5,
    name: 'Michael Brown',
    email: 'michael.brown@email.com',
    phone: '+1-555-0105',
    location: 'Oak Tree Farm',
    landSize: '55 acres',
    joinedDate: '2023-05-12'
  }
]

export const crops = [
  {
    id: 1,
    name: 'Wheat',
    farmerId: 1,
    farmerName: 'John Smith',
    season: 'Winter',
    area: '20 acres',
    plantedDate: '2024-10-01',
    expectedHarvest: '2025-03-15',
    status: 'Growing'
  },
  {
    id: 2,
    name: 'Rice',
    farmerId: 2,
    farmerName: 'Maria Garcia',
    season: 'Summer',
    area: '30 acres',
    plantedDate: '2024-06-15',
    expectedHarvest: '2024-11-20',
    status: 'Harvested'
  },
  {
    id: 3,
    name: 'Corn',
    farmerId: 3,
    farmerName: 'David Johnson',
    season: 'Summer',
    area: '25 acres',
    plantedDate: '2024-05-10',
    expectedHarvest: '2024-10-25',
    status: 'Harvested'
  },
  {
    id: 4,
    name: 'Soybeans',
    farmerId: 4,
    farmerName: 'Sarah Williams',
    season: 'Summer',
    area: '35 acres',
    plantedDate: '2024-05-20',
    expectedHarvest: '2024-11-10',
    status: 'Harvested'
  },
  {
    id: 5,
    name: 'Potatoes',
    farmerId: 5,
    farmerName: 'Michael Brown',
    season: 'Spring',
    area: '15 acres',
    plantedDate: '2024-03-15',
    expectedHarvest: '2024-08-30',
    status: 'Harvested'
  },
  {
    id: 6,
    name: 'Tomatoes',
    farmerId: 1,
    farmerName: 'John Smith',
    season: 'Spring',
    area: '10 acres',
    plantedDate: '2024-04-01',
    expectedHarvest: '2024-09-15',
    status: 'Growing'
  }
]

export const sales = [
  {
    id: 1,
    cropName: 'Rice',
    farmerName: 'Maria Garcia',
    quantity: '5000 kg',
    pricePerKg: '$2.50',
    totalAmount: '$12,500',
    saleDate: '2024-11-25',
    buyer: 'Green Grocers Ltd'
  },
  {
    id: 2,
    cropName: 'Corn',
    farmerName: 'David Johnson',
    quantity: '4000 kg',
    pricePerKg: '$1.80',
    totalAmount: '$7,200',
    saleDate: '2024-11-01',
    buyer: 'Farm Fresh Market'
  },
  {
    id: 3,
    cropName: 'Soybeans',
    farmerName: 'Sarah Williams',
    quantity: '6000 kg',
    pricePerKg: '$3.00',
    totalAmount: '$18,000',
    saleDate: '2024-11-15',
    buyer: 'Organic Foods Co'
  },
  {
    id: 4,
    cropName: 'Potatoes',
    farmerName: 'Michael Brown',
    quantity: '3500 kg',
    pricePerKg: '$1.20',
    totalAmount: '$4,200',
    saleDate: '2024-09-05',
    buyer: 'Local Supermarket'
  },
  {
    id: 5,
    cropName: 'Wheat',
    farmerName: 'John Smith',
    quantity: '2000 kg',
    pricePerKg: '$2.80',
    totalAmount: '$5,600',
    saleDate: '2024-10-20',
    buyer: 'Bakery Supplies Inc'
  }
]
