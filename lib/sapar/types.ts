export type Lang = "ru" | "kz";

export type TripMode = "passenger" | "parcel";

export type TripDate = "today" | "tomorrow";

export type SortOption = "cheap" | "early" | "rating";

export type TimeFilter = "all" | "morning" | "day" | "evening";

export type CityId =
  | "astana"
  | "karaganda"
  | "almaty"
  | "shymkent"
  | "kokshetau"
  | "pavlodar"
  | "taraz"
  | "kostanay";

export interface SearchState {
  from: CityId;
  to: CityId;
  date: TripDate;
  pax: number;
  size: number;
  mode: TripMode;
}

export interface ResultsFilters {
  verified: boolean;
  seats: boolean;
  parcel: boolean;
  time: TimeFilter;
}

export interface Direction {
  from: CityId;
  to: CityId;
  price: number;
  rides: number;
  dur: string;
  durKz: string;
}

export interface Ride {
  id: number;
  name: string;
  initials: string;
  hue: number;
  rating: number;
  reviews: number;
  verified: boolean;
  car: string;
  carColor: string;
  year: number;
  depart: string;
  arrive: string;
  seatPrice: number;
  parcelPrice: number;
  seatsFree: number;
  takesParcels: boolean;
  instant: boolean;
  note: string;
  noteKz: string;
}

export interface TranslationStrings {
  code: string;
  appName: string;
  passenger: string;
  parcel: string;
  heroLine1: string;
  heroLine2: string;
  heroSub: string;
  from: string;
  to: string;
  when: string;
  who: string;
  whoVal: (count: number) => string;
  parcelSize: string;
  sizeS: string;
  sizeM: string;
  sizeL: string;
  today: string;
  tomorrow: string;
  searchRide: string;
  searchDriver: string;
  swap: string;
  trustVerified: string;
  trustRating: string;
  trustPay: string;
  howTitle: string;
  how1t: string;
  how1d: string;
  how2t: string;
  how2d: string;
  how3t: string;
  how3d: string;
  safeTitle: string;
  safe1t: string;
  safe1d: string;
  safe2t: string;
  safe2d: string;
  safe3t: string;
  safe3d: string;
  dirTitle: string;
  dirFrom: string;
  perSeat: string;
  rides: (count: number) => string;
  driverCtaTitle: string;
  driverCtaDesc: string;
  driverCtaBtn: string;
  resFound: (count: number) => string;
  sort: string;
  sortCheap: string;
  sortEarly: string;
  sortRating: string;
  fVerified: string;
  fSeats: string;
  fParcel: string;
  verified: string;
  seats: (count: number) => string;
  takesParcels: string;
  departs: string;
  reviewsN: (count: number) => string;
  seat: string;
  parcelLabel: string;
  book: string;
  instant: string;
  nav: {
    search: string;
    trips: string;
    create: string;
    profile: string;
  };
  editSearch: string;
  kaspiHold: string;
}
