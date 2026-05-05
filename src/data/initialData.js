// Used when API is cold or offline
export const initialServices = [
  {
    id: 'svc-1',
    name: 'Skin Fade',
    priceEuros: 25,
    durationMins: 45,
    category: 'Hair',
  },
  {
    id: 'svc-2',
    name: 'Beard Sculpt',
    priceEuros: 15,
    durationMins: 25,
    category: 'Beard',
  },
  {
    id: 'svc-3',
    name: 'The Full Treatment',
    priceEuros: 45,
    durationMins: 75,
    category: 'VIP',
  },
  {
    id: 'svc-4',
    name: 'Classic Crop',
    priceEuros: 22,
    durationMins: 35,
    category: 'Hair',
  },
  {
    id: 'svc-5',
    name: 'Hot Towel Shave',
    priceEuros: 28,
    durationMins: 40,
    category: 'Beard',
  },
  {
    id: 'svc-6',
    name: 'Cut & Beard Combo',
    priceEuros: 35,
    durationMins: 55,
    category: 'VIP',
  },
]

export const initialBarbers = [
  { id: 'brb-1', name: "Marcus O'Neill", active: true, sortOrder: 0 },
  { id: 'brb-2', name: 'James Doyle', active: true, sortOrder: 1 },
  { id: 'brb-3', name: 'Alex Byrne', active: true, sortOrder: 2 },
]

export const initialAppointments = [
  {
    id: 'apt-1',
    customerName: "Liam O'Sullivan",
    serviceName: 'Skin Fade',
    time24h: '09:30',
    status: 'Booked',
    dateISO: '2026-05-02',
    barberId: 'brb-1',
    barberName: "Marcus O'Neill",
  },
  {
    id: 'apt-2',
    customerName: 'Sean Murphy',
    serviceName: 'Beard Sculpt',
    time24h: '10:15',
    status: 'Checked In',
    dateISO: '2026-05-02',
    barberId: 'brb-2',
    barberName: 'James Doyle',
  },
  {
    id: 'apt-3',
    customerName: 'Patrick Walsh',
    serviceName: 'The Full Treatment',
    time24h: '11:00',
    status: 'Booked',
    dateISO: '2026-05-02',
    barberId: 'brb-3',
    barberName: 'Alex Byrne',
  },
  {
    id: 'apt-4',
    customerName: 'James Byrne',
    serviceName: 'Classic Crop',
    time24h: '14:45',
    status: 'Booked',
    dateISO: '2026-05-01',
    barberId: 'brb-1',
    barberName: "Marcus O'Neill",
  },
  {
    id: 'apt-5',
    customerName: 'Conor Ryan',
    serviceName: 'Cut & Beard Combo',
    time24h: '16:20',
    status: 'Booked',
    dateISO: '2026-05-03',
    barberId: 'brb-2',
    barberName: 'James Doyle',
  },
  {
    id: 'apt-6',
    customerName: 'Dylan Kelly',
    serviceName: 'Hot Towel Shave',
    time24h: '17:00',
    status: 'Checked In',
    dateISO: '2026-05-02',
    barberId: 'brb-1',
    barberName: "Marcus O'Neill",
  },
]

export const initialWeeklySchedule = [
  { closed: true, open: '', close: '', note: 'Rest day' },
  { closed: false, open: '09:00', close: '18:00', note: 'Walk-ins from 12:00' },
  { closed: false, open: '09:00', close: '20:00', note: 'Late evening' },
  { closed: false, open: '09:00', close: '20:00', note: 'Late evening' },
  { closed: false, open: '09:00', close: '19:00', note: 'Busy — book ahead' },
  { closed: false, open: '08:30', close: '17:00', note: 'Weekend slots' },
  { closed: true, open: '', close: '', note: 'Family day' },
]
