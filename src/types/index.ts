// ============================================================================
// TravelBank Ultra - Type Definitions
// ============================================================================

// ============================================================================
// Theme Types
// ============================================================================
export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  accent: string;
  accentLight: string;
  background: string;
  backgroundSecondary: string;
  backgroundTertiary: string;
  surface: string;
  surfaceElevated: string;
  surfacePressed: string;
  card: string;
  cardElevated: string;
  text: string;
  textSecondary: string;
  textTertiary: string;
  textInverse: string;
  border: string;
  borderLight: string;
  divider: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  error: string;
  errorLight: string;
  info: string;
  infoLight: string;
  shadow: string;
  overlay: string;
  gradient1Start: string;
  gradient1End: string;
  gradient2Start: string;
  gradient2End: string;
  gradient3Start: string;
  gradient3End: string;
  glassBg: string;
  glassBorder: string;
  neuBgLight: string;
  neuBgDark: string;
  neuShadowLight: string;
  neuShadowDark: string;
  tabBarBg: string;
  tabBarActive: string;
  tabBarInactive: string;
  statusBarStyle: 'light' | 'dark';
  shimmerBase: string;
  shimmerHighlight: string;
  inputBg: string;
  inputBorder: string;
  inputText: string;
  inputPlaceholder: string;
  buttonPrimaryBg: string;
  buttonPrimaryText: string;
  buttonSecondaryBg: string;
  buttonSecondaryText: string;
  buttonDisabledBg: string;
  buttonDisabledText: string;
  chipBg: string;
  chipText: string;
  chipSelectedBg: string;
  chipSelectedText: string;
  badgeBg: string;
  badgeText: string;
  headerBg: string;
  headerText: string;
  toastSuccessBg: string;
  toastErrorBg: string;
  toastInfoBg: string;
  toastWarningBg: string;
  aiAssistantBg: string;
  aiAssistantText: string;
  aiAssistantAccent: string;
  ratingStarActive: string;
  ratingStarInactive: string;
  progressBarBg: string;
  progressBarFill: string;
  switchTrackOn: string;
  switchTrackOff: string;
  switchThumb: string;
  modalOverlay: string;
  modalBg: string;
  seatAvailable: string;
  seatSelected: string;
  seatOccupied: string;
  seatPremium: string;
}

export interface Theme {
  dark: boolean;
  colors: ThemeColors;
  spacing: ThemeSpacing;
  borderRadius: ThemeBorderRadius;
  typography: ThemeTypography;
  shadows: ThemeShadows;
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}

export interface ThemeBorderRadius {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

export interface ThemeTypography {
  h1: TextStyle;
  h2: TextStyle;
  h3: TextStyle;
  h4: TextStyle;
  body: TextStyle;
  bodySmall: TextStyle;
  caption: TextStyle;
  button: TextStyle;
  label: TextStyle;
  overline: TextStyle;
}

export interface TextStyle {
  fontSize: number;
  fontWeight: string;
  lineHeight: number;
  letterSpacing?: number;
}

export interface ThemeShadows {
  sm: ShadowStyle;
  md: ShadowStyle;
  lg: ShadowStyle;
  xl: ShadowStyle;
}

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

// ============================================================================
// App Mode Types
// ============================================================================
export type AppMode = 'travel' | 'banking';

export interface AppState {
  mode: AppMode;
  isDarkMode: boolean;
  favorites: string[];
  searchHistory: SearchHistoryItem[];
  recentTransactions: Transaction[];
  settings: AppSettings;
  notifications: AppNotification[];
}

export interface AppSettings {
  currency: string;
  language: string;
  notificationsEnabled: boolean;
  biometricEnabled: boolean;
  hapticEnabled: boolean;
  autoSave: boolean;
  defaultPaymentMethod: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  type: 'flight' | 'hotel' | 'train' | 'bus';
  timestamp: string;
  details?: Record<string, string>;
}

// ============================================================================
// Flight Types
// ============================================================================
export interface Airport {
  code: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  terminals: string[];
}

export interface FlightSearchParams {
  tripType: 'one-way' | 'round-trip' | 'multi-city';
  origin: Airport;
  destination: Airport;
  departDate: string;
  returnDate?: string;
  passengers: PassengerCount;
  cabinClass: CabinClass;
  directOnly: boolean;
  flexibleDates: boolean;
  preferredAirlines?: string[];
  maxPrice?: number;
  multiCityLegs?: MultiCityLeg[];
}

export interface MultiCityLeg {
  id: string;
  origin: Airport;
  destination: Airport;
  date: string;
}

export interface PassengerCount {
  adults: number;
  children: number;
  infants: number;
}

export type CabinClass = 'economy' | 'premium-economy' | 'business' | 'first';

export interface Flight {
  id: string;
  flightNumber: string;
  airline: Airline;
  origin: Airport;
  destination: Airport;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  stops: number;
  stopDetails: StopDetail[];
  price: FlightPrice;
  aircraft: string;
  cabinClass: CabinClass;
  seatsAvailable: number;
  baggage: BaggageInfo;
  amenities: string[];
  onTimePerformance: number;
  carbonEmissions: number;
  refundable: boolean;
  changeable: boolean;
  wifiAvailable: boolean;
  mealIncluded: boolean;
  entertainmentAvailable: boolean;
  powerOutlet: boolean;
  legroom: string;
  rating: number;
  reviewCount: number;
}

export interface Airline {
  code: string;
  name: string;
  logo: string;
  alliance: string;
  rating: number;
  color: string;
}

export interface StopDetail {
  airport: Airport;
  duration: string;
  arrivalTime: string;
  departureTime: string;
  changeOfAircraft: boolean;
}

export interface FlightPrice {
  base: number;
  tax: number;
  total: number;
  currency: string;
  perPerson: number;
  originalPrice?: number;
  discount?: number;
  fareType: string;
  fareRules: string[];
}

export interface BaggageInfo {
  cabin: string;
  checkedIncluded: number;
  checkedWeight: string;
  extraBagPrice: number;
}

export interface SeatMap {
  aircraft: string;
  totalRows: number;
  seatsPerRow: number;
  layout: string;
  sections: SeatSection[];
}

export interface SeatSection {
  name: string;
  class: CabinClass;
  startRow: number;
  endRow: number;
  seats: Seat[];
  legroom: string;
  price: number;
}

export interface Seat {
  id: string;
  row: number;
  column: string;
  type: 'window' | 'middle' | 'aisle';
  status: 'available' | 'occupied' | 'selected' | 'blocked';
  price: number;
  isExitRow: boolean;
  hasExtraLegroom: boolean;
  isPremium: boolean;
  features: string[];
}

export interface PassengerDetails {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  nationality: string;
  passportNumber: string;
  passportExpiry: string;
  gender: string;
  seatPreference: string;
  mealPreference: string;
  specialAssistance: string[];
  frequentFlyerNumber?: string;
  selectedSeat?: Seat;
}

export interface FlightBooking {
  id: string;
  bookingReference: string;
  status: BookingStatus;
  flight: Flight;
  returnFlight?: Flight;
  passengers: PassengerDetails[];
  totalPrice: number;
  currency: string;
  paymentMethod: PaymentMethod;
  bookedAt: string;
  insurance?: TravelInsurance;
  addOns: AddOn[];
  contactEmail: string;
  contactPhone: string;
  specialRequests: string;
  eTicketUrl: string;
  boardingPassUrl: string;
  cancellationPolicy: string;
  modificationPolicy: string;
  loyaltyPointsEarned: number;
}

export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed' | 'modified' | 'refunded';

export interface TravelInsurance {
  id: string;
  type: string;
  coverage: string;
  price: number;
  provider: string;
  details: string[];
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
}

// ============================================================================
// Hotel Types
// ============================================================================
export interface HotelSearchParams {
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  guests: GuestCount;
  priceRange: PriceRange;
  starRating: number[];
  amenities: string[];
  propertyType: string[];
  sortBy: string;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
}

export interface GuestCount {
  adults: number;
  children: number;
  childrenAges: number[];
}

export interface PriceRange {
  min: number;
  max: number;
}

export interface Hotel {
  id: string;
  name: string;
  description: string;
  address: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  starRating: number;
  userRating: number;
  reviewCount: number;
  pricePerNight: number;
  originalPrice: number;
  currency: string;
  images: string[];
  thumbnailUrl: string;
  amenities: HotelAmenity[];
  rooms: HotelRoom[];
  reviews: HotelReview[];
  policies: HotelPolicy;
  nearbyAttractions: NearbyAttraction[];
  distanceFromCenter: string;
  propertyType: string;
  chain: string;
  checkInTime: string;
  checkOutTime: string;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  parkingAvailable: boolean;
  petFriendly: boolean;
  sustainabilityScore: number;
  badges: string[];
  specialOffers: SpecialOffer[];
  contactNumber: string;
  website: string;
}

export interface HotelAmenity {
  id: string;
  name: string;
  icon: string;
  category: string;
  description: string;
  available: boolean;
  premium: boolean;
}

export interface HotelRoom {
  id: string;
  name: string;
  description: string;
  type: string;
  maxOccupancy: number;
  bedType: string;
  bedCount: number;
  size: string;
  view: string;
  pricePerNight: number;
  originalPrice: number;
  currency: string;
  images: string[];
  amenities: string[];
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  refundable: boolean;
  availableRooms: number;
  smokingAllowed: boolean;
  accessibility: boolean;
  floorLevel: string;
  specialFeatures: string[];
}

export interface HotelReview {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  stayDate: string;
  roomType: string;
  travelType: string;
  pros: string[];
  cons: string[];
  photos: string[];
  helpful: number;
  response?: HotelResponse;
  categories: ReviewCategory[];
}

export interface ReviewCategory {
  name: string;
  rating: number;
}

export interface HotelResponse {
  text: string;
  date: string;
  author: string;
}

export interface HotelPolicy {
  checkIn: string;
  checkOut: string;
  cancellation: string;
  childPolicy: string;
  petPolicy: string;
  smokingPolicy: string;
  extraBedPolicy: string;
  damagePolicy: string;
  paymentMethods: string[];
  importantInfo: string[];
}

export interface NearbyAttraction {
  id: string;
  name: string;
  type: string;
  distance: string;
  rating: number;
  description: string;
  image: string;
}

export interface SpecialOffer {
  id: string;
  title: string;
  description: string;
  discount: number;
  validUntil: string;
  code: string;
  conditions: string[];
}

export interface HotelBooking {
  id: string;
  bookingReference: string;
  status: BookingStatus;
  hotel: Hotel;
  room: HotelRoom;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: GuestCount;
  totalPrice: number;
  currency: string;
  paymentMethod: PaymentMethod;
  bookedAt: string;
  specialRequests: string;
  addOns: AddOn[];
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  arrivalTime: string;
  loyaltyPointsEarned: number;
  confirmationUrl: string;
}

// ============================================================================
// Train/Bus Types
// ============================================================================
export interface TrainSearchParams {
  type: 'train' | 'bus';
  origin: string;
  destination: string;
  date: string;
  returnDate?: string;
  passengers: number;
  class: TrainClass;
  quota: string;
  flexibleDates: boolean;
}

export type TrainClass = 'sleeper' | 'ac-3tier' | 'ac-2tier' | 'ac-1st' | 'chair-car' | 'general' | 'seater' | 'semi-sleeper' | 'ac-sleeper';

export interface Train {
  id: string;
  trainNumber: string;
  name: string;
  type: string;
  operator: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  distance: string;
  runsOn: string[];
  classes: TrainClassInfo[];
  stops: TrainStop[];
  pantryAvailable: boolean;
  rating: number;
  reviewCount: number;
  onTimePerformance: number;
  amenities: string[];
  coachLayout: string;
  lastUpdated: string;
}

export interface TrainClassInfo {
  type: TrainClass;
  name: string;
  price: number;
  available: number;
  waitlist: number;
  status: 'available' | 'rac' | 'waitlist' | 'not-available';
  chartPrepared: boolean;
  lastUpdated: string;
}

export interface TrainStop {
  station: string;
  stationCode: string;
  arrival: string;
  departure: string;
  halt: string;
  day: number;
  distance: string;
  platform: string;
}

export interface Bus {
  id: string;
  busNumber: string;
  name: string;
  operator: string;
  operatorRating: number;
  type: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  durationMinutes: number;
  price: number;
  originalPrice: number;
  currency: string;
  seatsAvailable: number;
  totalSeats: number;
  amenities: string[];
  boardingPoints: BoardingPoint[];
  droppingPoints: BoardingPoint[];
  rating: number;
  reviewCount: number;
  cancellationPolicy: string;
  isAC: boolean;
  isSleeper: boolean;
  hasWifi: boolean;
  hasCharging: boolean;
  hasTV: boolean;
  hasBlanket: boolean;
  hasWaterBottle: boolean;
  photos: string[];
  liveTracking: boolean;
}

export interface BoardingPoint {
  id: string;
  name: string;
  address: string;
  time: string;
  landmark: string;
  contactNumber: string;
}

export interface TrainBooking {
  id: string;
  bookingReference: string;
  pnr: string;
  status: BookingStatus;
  train: Train;
  class: TrainClass;
  passengers: TrainPassenger[];
  boardingStation: string;
  destinationStation: string;
  journeyDate: string;
  totalPrice: number;
  currency: string;
  paymentMethod: PaymentMethod;
  bookedAt: string;
  foodPreferences: FoodPreference[];
  insuranceOptedIn: boolean;
  eTicketUrl: string;
  chartStatus: string;
  coachNumber: string;
  seatNumbers: string[];
  waitlistNumber?: number;
  cancellationPolicy: string;
}

export interface TrainPassenger {
  id: string;
  name: string;
  age: number;
  gender: string;
  berth: string;
  seatNumber: string;
  status: string;
  idType: string;
  idNumber: string;
  foodPreference: string;
  nationality: string;
}

export interface FoodPreference {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  vegetarian: boolean;
  image: string;
  available: boolean;
  quantity: number;
  customizations: string[];
  allergens: string[];
  calories: number;
  servingSize: string;
}

// ============================================================================
// Banking Types
// ============================================================================
export interface BankAccount {
  id: string;
  accountNumber: string;
  accountType: AccountType;
  bankName: string;
  bankLogo: string;
  balance: number;
  availableBalance: number;
  currency: string;
  ifscCode: string;
  branchName: string;
  holderName: string;
  isDefault: boolean;
  linkedCards: BankCard[];
  recentTransactions: Transaction[];
  monthlyStatement: MonthlyStatement;
  interestRate: number;
  minimumBalance: number;
  overdraftLimit: number;
  lastUpdated: string;
  status: 'active' | 'frozen' | 'closed';
  openedDate: string;
  nominees: Nominee[];
}

export type AccountType = 'savings' | 'current' | 'salary' | 'fd' | 'rd' | 'nri';

export interface BankCard {
  id: string;
  cardNumber: string;
  cardType: 'debit' | 'credit' | 'prepaid';
  network: 'visa' | 'mastercard' | 'rupay' | 'amex';
  holderName: string;
  expiryDate: string;
  isActive: boolean;
  isBlocked: boolean;
  creditLimit?: number;
  availableLimit?: number;
  outstandingAmount?: number;
  minimumDue?: number;
  dueDate?: string;
  rewardPoints: number;
  linkedAccount: string;
  billingAddress: string;
  internationalEnabled: boolean;
  onlineEnabled: boolean;
  contactlessEnabled: boolean;
  dailyLimit: number;
  monthlyLimit: number;
  cardColor: string;
  cardDesign: string;
  benefits: string[];
  annualFee: number;
  cashbackRate: number;
  emiOptions: EMIOption[];
}

export interface EMIOption {
  id: string;
  tenure: number;
  interestRate: number;
  monthlyEmi: number;
  totalAmount: number;
  processingFee: number;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: string;
  description: string;
  merchantName: string;
  merchantLogo: string;
  merchantCategory: string;
  category: string;
  categoryIcon: string;
  date: string;
  time: string;
  status: TransactionStatus;
  referenceNumber: string;
  accountNumber: string;
  balanceAfter: number;
  paymentMethod: string;
  upiId?: string;
  ifscCode?: string;
  beneficiaryName?: string;
  remarks: string;
  tags: string[];
  isRecurring: boolean;
  receiptUrl: string;
  disputeStatus?: DisputeStatus;
  cashbackEarned?: number;
  rewardPoints?: number;
  location?: string;
  latitude?: number;
  longitude?: number;
}

export type TransactionType = 'credit' | 'debit';
export type TransactionStatus = 'completed' | 'pending' | 'failed' | 'reversed' | 'processing';
export type DisputeStatus = 'none' | 'raised' | 'investigating' | 'resolved' | 'rejected';

export interface MonthlyStatement {
  month: string;
  year: number;
  openingBalance: number;
  closingBalance: number;
  totalCredits: number;
  totalDebits: number;
  transactionCount: number;
  averageBalance: number;
  interestEarned: number;
  charges: number;
  downloadUrl: string;
}

export interface Nominee {
  id: string;
  name: string;
  relationship: string;
  dateOfBirth: string;
  percentage: number;
  address: string;
  phone: string;
}

// ============================================================================
// UPI/Payment Types
// ============================================================================
export interface UPIContact {
  id: string;
  name: string;
  upiId: string;
  phone: string;
  avatar: string;
  bankName: string;
  isFavorite: boolean;
  recentAmount: number;
  lastTransactionDate: string;
  transactionCount: number;
  isVerified: boolean;
  nickname?: string;
}

export interface UPITransaction {
  id: string;
  amount: number;
  currency: string;
  senderUpiId: string;
  receiverUpiId: string;
  receiverName: string;
  note: string;
  status: TransactionStatus;
  timestamp: string;
  referenceNumber: string;
  bankReferenceNumber: string;
  debitAccount: string;
  creditAccount: string;
  transactionFee: number;
  gst: number;
  receiptUrl: string;
}

export interface QRCodeData {
  upiId: string;
  name: string;
  amount?: number;
  note?: string;
  merchantCode?: string;
}

export interface PaymentMethod {
  id: string;
  type: 'upi' | 'card' | 'netbanking' | 'wallet' | 'emi' | 'cash';
  name: string;
  details: string;
  icon: string;
  isDefault: boolean;
  lastUsed: string;
}

// ============================================================================
// Bills Types
// ============================================================================
export interface BillCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  gradient: string[];
  description: string;
  providers: BillProvider[];
  popularBillers: string[];
}

export interface BillProvider {
  id: string;
  name: string;
  logo: string;
  category: string;
  regions: string[];
  accountNumberLabel: string;
  accountNumberFormat: string;
  billFetchSupported: boolean;
  autoPay: boolean;
  cashbackOffer?: string;
}

export interface Bill {
  id: string;
  provider: BillProvider;
  category: string;
  accountNumber: string;
  customerName: string;
  billAmount: number;
  dueDate: string;
  billDate: string;
  billPeriod: string;
  status: BillStatus;
  lateFee: number;
  previousBalance: number;
  currentCharges: number;
  adjustments: number;
  totalAmount: number;
  billDetails: BillDetail[];
  paymentHistory: BillPayment[];
  autoPayEnabled: boolean;
  reminderSet: boolean;
  downloadUrl: string;
}

export type BillStatus = 'pending' | 'paid' | 'overdue' | 'partial' | 'processing';

export interface BillDetail {
  description: string;
  amount: number;
  units?: string;
  rate?: string;
}

export interface BillPayment {
  id: string;
  amount: number;
  date: string;
  method: string;
  referenceNumber: string;
  status: TransactionStatus;
  receiptUrl: string;
}

// ============================================================================
// Investment Types
// ============================================================================
export interface FixedDeposit {
  id: string;
  bankName: string;
  bankLogo: string;
  interestRate: number;
  minAmount: number;
  maxAmount: number;
  tenures: FDTenure[];
  seniorCitizenExtraRate: number;
  prematureWithdrawal: boolean;
  prematureWithdrawalPenalty: number;
  autoRenewal: boolean;
  taxSaver: boolean;
  compoundingFrequency: string;
  rating: number;
  features: string[];
  specialSchemes: string[];
}

export interface FDTenure {
  months: number;
  label: string;
  interestRate: number;
  seniorRate: number;
}

export interface FDCalculation {
  principal: number;
  tenure: number;
  interestRate: number;
  maturityAmount: number;
  totalInterest: number;
  monthlyInterest: number;
  compoundingFrequency: string;
  taxDeducted: number;
  netMaturityAmount: number;
  effectiveRate: number;
  breakdownByYear: YearlyBreakdown[];
}

export interface YearlyBreakdown {
  year: number;
  openingBalance: number;
  interestEarned: number;
  closingBalance: number;
  taxDeducted: number;
}

export interface MutualFund {
  id: string;
  name: string;
  fundHouse: string;
  fundHouseLogo: string;
  category: string;
  subCategory: string;
  nav: number;
  navDate: string;
  aum: number;
  expenseRatio: number;
  exitLoad: string;
  minSipAmount: number;
  minLumpsum: number;
  returns: FundReturns;
  riskLevel: 'low' | 'moderate' | 'high' | 'very-high';
  rating: number;
  fundManager: string;
  launchDate: string;
  benchmark: string;
  holdings: FundHolding[];
  sectorAllocation: SectorAllocation[];
  sipDates: number[];
  features: string[];
  taxImplications: string;
  lockInPeriod: string;
  historicalNav: HistoricalData[];
}

export interface FundReturns {
  oneMonth: number;
  threeMonths: number;
  sixMonths: number;
  oneYear: number;
  threeYears: number;
  fiveYears: number;
  tenYears: number;
  sinceInception: number;
}

export interface FundHolding {
  name: string;
  sector: string;
  percentage: number;
  value: number;
  changePercent: number;
}

export interface SectorAllocation {
  sector: string;
  percentage: number;
  color: string;
}

export interface HistoricalData {
  date: string;
  value: number;
}

export interface GoldInvestment {
  id: string;
  type: 'digital-gold' | 'sovereign-gold-bond' | 'gold-etf' | 'gold-fund';
  name: string;
  provider: string;
  providerLogo: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  minInvestment: number;
  purity: string;
  returns: GoldReturns;
  features: string[];
  taxBenefits: string;
  liquidity: string;
  historicalPrices: HistoricalData[];
}

export interface GoldReturns {
  oneMonth: number;
  threeMonths: number;
  sixMonths: number;
  oneYear: number;
  threeYears: number;
  fiveYears: number;
}

export interface Portfolio {
  id: string;
  totalValue: number;
  totalInvested: number;
  totalReturns: number;
  totalReturnsPercent: number;
  xirr: number;
  dayChange: number;
  dayChangePercent: number;
  investments: PortfolioInvestment[];
  assetAllocation: AssetAllocation[];
  historicalValue: HistoricalData[];
  goalProgress: GoalProgress[];
}

export interface PortfolioInvestment {
  id: string;
  name: string;
  type: 'fd' | 'mutual-fund' | 'gold' | 'stock';
  invested: number;
  currentValue: number;
  returns: number;
  returnsPercent: number;
  units: number;
  nav: number;
  lastUpdated: string;
}

export interface AssetAllocation {
  asset: string;
  percentage: number;
  value: number;
  color: string;
}

export interface GoalProgress {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  monthlyContribution: number;
  onTrack: boolean;
  icon: string;
  color: string;
}

// ============================================================================
// AI Assistant Types
// ============================================================================
export interface AIMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestions?: string[];
  actions?: AIAction[];
  isTyping?: boolean;
}

export interface AIAction {
  id: string;
  label: string;
  icon: string;
  action: string;
  params?: Record<string, string>;
}

// ============================================================================
// Dispute Types
// ============================================================================
export interface DisputeReport {
  id: string;
  transactionId: string;
  type: string;
  reason: string;
  description: string;
  status: DisputeStatus;
  createdAt: string;
  updatedAt: string;
  expectedResolution: string;
  attachments: string[];
  messages: DisputeMessage[];
  refundAmount?: number;
  refundStatus?: string;
}

export interface DisputeMessage {
  id: string;
  sender: 'user' | 'bank';
  message: string;
  timestamp: string;
  attachments: string[];
}

// ============================================================================
// Support Chat Types
// ============================================================================
export interface SupportMessage {
  id: string;
  type: 'user' | 'agent' | 'system';
  content: string;
  timestamp: string;
  agentName?: string;
  agentAvatar?: string;
  attachments?: string[];
  quickReplies?: string[];
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  messages: SupportMessage[];
  assignedAgent: string;
  resolution?: string;
}

// ============================================================================
// Navigation Types
// ============================================================================
export type TravelFlightsStackParamList = {
  FlightSearch: undefined;
  FlightResults: { params: FlightSearchParams };
  FlightDetails: { flight: Flight };
  SeatSelection: { flight: Flight; passengers: PassengerDetails[] };
  PassengerDetails: { flight: Flight; seat?: Seat };
  FlightPayment: { flight: Flight; passengers: PassengerDetails[]; totalPrice: number };
  FlightConfirmation: { booking: FlightBooking };
};

export type TravelHotelsStackParamList = {
  HotelSearch: undefined;
  HotelResults: { params: HotelSearchParams };
  HotelDetails: { hotel: Hotel };
  RoomSelection: { hotel: Hotel };
  HotelBookingForm: { hotel: Hotel; room: HotelRoom };
  HotelPayment: { hotel: Hotel; room: HotelRoom; nights: number; totalPrice: number };
  HotelConfirmation: { booking: HotelBooking };
};

export type TravelTrainsStackParamList = {
  TrainSearch: undefined;
  TrainResults: { params: TrainSearchParams };
  TrainSeatSelection: { train: Train; classInfo: TrainClassInfo };
  TrainPassengerDetails: { train: Train; seats: string[] };
  TrainFoodSelection: { train: Train; passengers: TrainPassenger[] };
  TrainPayment: { train: Train; passengers: TrainPassenger[]; foods: FoodPreference[]; totalPrice: number };
  TrainConfirmation: { booking: TrainBooking };
};

export type TravelBookingsStackParamList = {
  AllBookings: undefined;
  BookingItinerary: { booking: FlightBooking | HotelBooking | TrainBooking; type: string };
  CancelBooking: { booking: FlightBooking | HotelBooking | TrainBooking; type: string };
  ModifyBooking: { booking: FlightBooking | HotelBooking | TrainBooking; type: string };
  RefundStatus: { bookingId: string };
};

export type BankingAccountsStackParamList = {
  AccountsDashboard: undefined;
  TransactionDetails: { transaction: Transaction };
  DisputeReport: { transaction: Transaction };
  SupportChat: { transaction?: Transaction; category?: string };
  CardDetails: { card: BankCard };
  StatementView: { account: BankAccount; month: string };
};

export type BankingSendMoneyStackParamList = {
  SendMoneyHome: undefined;
  EnterAmount: { contact: UPIContact };
  ConfirmTransfer: { contact: UPIContact; amount: number; note: string };
  EnterPIN: { contact: UPIContact; amount: number; note: string };
  TransferSuccess: { transaction: UPITransaction };
  TransferReceipt: { transaction: UPITransaction };
  QRScanner: undefined;
};

export type BankingBillsStackParamList = {
  BillCategories: undefined;
  BillProviders: { category: BillCategory };
  EnterBillDetails: { provider: BillProvider };
  BillDetails: { bill: Bill };
  BillPayment: { bill: Bill };
  BillPaymentSuccess: { bill: Bill; payment: BillPayment };
};

export type BankingInvestmentsStackParamList = {
  InvestmentsDashboard: undefined;
  FDList: undefined;
  FDCalculator: { fd: FixedDeposit };
  FDInvestConfirm: { fd: FixedDeposit; calculation: FDCalculation };
  MutualFundList: undefined;
  MutualFundDetails: { fund: MutualFund };
  GoldInvestment: undefined;
  GoldInvestDetails: { gold: GoldInvestment };
  PortfolioView: undefined;
  PortfolioReturns: { portfolio: Portfolio };
  GoalDetails: { goal: GoalProgress };
};
