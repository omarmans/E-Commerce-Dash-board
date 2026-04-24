export interface SignUpRequest {
  firstName: string;
  secondName?: string;
  lastName: string;
  username: string;
  password: string;
  email: string;
  phone?: string;
  secondPhone?: string;
  country: string;
  city: string;
  address: string;
  status: 'active' | 'inactive';
  nickname?: string;
  gender: 'male' | 'female';
  dob: string; // ISO string
  image?: File | null;
}
