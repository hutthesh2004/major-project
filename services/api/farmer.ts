import { apiClient, isDemoTransportEnabled } from './client'

export type DemoAmount = string

export type FarmerProfile = {
  id: string
  farmer_id: string
  full_name: string
  mobile_number: string
  email?: string | null
  village?: string | null
  taluk?: string | null
  district?: string | null
  society_id?: string | null
  society: string
  collection_center_id: string
  collection_center: string
  address?: string | null
  preferred_language: string
  status: string
  demo_account: boolean
}

export type FarmerCollection = {
  id: string
  farmer_id: string
  collection_number: string
  receipt_id: string
  sample_number: number
  collection_center_id: string
  collection_center: string
  collected_at: string
  collection_date: string
  session: 'morning' | 'evening'
  milk_type: 'cow' | 'buffalo'
  quantity_litres: DemoAmount
  fat_percent: DemoAmount
  snf_percent: DemoAmount
  clr: DemoAmount
  rate_per_litre: DemoAmount
  total_amount: DemoAmount
  collection_mode: string
  edited: boolean
  status: string
}

export type FarmerPayment = {
  id: string
  farmer_id: string
  payment_reference: string
  period_start: string
  period_end: string
  gross_earnings: DemoAmount
  total_deductions: DemoAmount
  net_payable: DemoAmount
  status: 'pending' | 'processing' | 'completed' | 'failed'
  payment_method: string
  simulated: boolean
  settlement_date?: string | null
  created_at?: string | null
}

export type FarmerLedgerEntry = {
  id: string
  date: string
  type: string
  direction: 'credit' | 'debit'
  description: string
  reference_number: string
  amount: DemoAmount
  balance_after: DemoAmount
}

export type FarmerProduct = {
  id: string
  sku: string
  name: string
  category: string
  description: string
  image_url?: string | null
  price: DemoAmount
  stock: number
  unit: string
  status: string
}

export type FarmerCoupon = {
  id: string
  code: string
  description: string
  discount_type: 'percent' | 'fixed'
  discount_value: DemoAmount
  minimum_order: DemoAmount
  starts_on: string
  ends_on: string
  usage_limit: number | null
  redeemed_count: number
  status: string
  demo_content: boolean
}

export type FarmerOrderItem = {
  product_id: string
  product_name: string
  quantity: number
  unit_price: DemoAmount
  amount: DemoAmount
}

export type FarmerOrder = {
  id: string
  order_number: string
  coupon_code?: string | null
  subtotal: DemoAmount
  discount: DemoAmount
  tax: DemoAmount
  total: DemoAmount
  status: string
  payment_status: string
  simulated: boolean
  created_at: string
  items: FarmerOrderItem[]
}

export type FarmerCart = {
  items: Array<{
    id: string
    product_id: string
    product_name: string
    quantity: number
    unit_price: DemoAmount
    amount: DemoAmount
    stock: number
  }>
  subtotal: DemoAmount
  item_count: number
}

export type FarmerLivestock = {
  id: string
  tag_number: string
  name: string
  species: string
  breed: string
  age_years: DemoAmount
  status: string
}

export type FarmerAppointment = {
  id: string
  livestock_id: string
  livestock_tag: string
  livestock_name: string
  appointment_type: string
  appointment_date: string
  start_time: string
  issue_description: string
  doctor_name?: string | null
  status: string
  created_at?: string | null
  updated_at?: string | null
}

export type FarmerNotification = {
  id: string
  category: string
  title: string
  message: string
  related_type?: string | null
  related_id?: string | null
  is_read: boolean
  created_at: string
  channel: 'in_app'
  delivery_claim: string
}

export type FarmerSettings = {
  notification_preferences: Record<string, boolean>
  ui_preferences: { theme: 'light' | 'dark' | 'system'; font_size: 'small' | 'normal' | 'large'; contrast: 'standard' | 'high'; language: 'en' | 'kn' | 'hi' | 'ta' | 'te' }
  livestock_preferences: Record<string, boolean>
  bank_details: {
    bank_name: string
    account_holder: string
    account_last4: string
    masked_account_number?: string
    ifsc: string
    verification_status: string
    change_request_status: string
    demo_account: boolean
  }
}

export type FarmerNewsItem = {
  id: string
  title: string
  description: string
  category: string
  published_at: string
  issuing_organization: string
  source_label: string
  is_demo: boolean
}

export type FarmerScheme = {
  id: string
  name: string
  description: string
  category: string
  eligibility: string
  benefits: string
  required_documents: string[]
  application_procedure: string
  source_label: string
  official_url?: string | null
  deadline?: string | null
  is_verified: boolean
  demo_content: boolean
}

export type FarmerSupportTicket = {
  id: string
  reference: string
  category: string
  subject: string
  description: string
  status: string
  created_at: string
}

export type FarmerChatMessage = {
  id: string
  conversation_id: string
  role: 'user' | 'assistant'
  message: string
  created_at: string
}

export type FarmerReport = {
  total_sessions: number
  total_quantity: DemoAmount
  total_earnings: DemoAmount
  average_fat: DemoAmount
  average_snf: DemoAmount
  by_milk_type: Record<string, DemoAmount>
  by_shift: Record<string, DemoAmount>
  monthly: Array<{ month: string; quantity: DemoAmount; earnings: DemoAmount; sessions: number }>
  collections: FarmerCollection[]
}

export type FarmerDashboard = {
  today: string
  today_quantity: DemoAmount
  today_amount: DemoAmount
  morning_quantity: DemoAmount
  evening_quantity: DemoAmount
  current_month_quantity: DemoAmount
  current_month_earnings: DemoAmount
  total_earnings: DemoAmount
  paid_amount: DemoAmount
  pending_amount: DemoAmount
  average_fat: DemoAmount
  average_snf: DemoAmount
  active_coupon_count: number
  unread_notifications: number
  recent_collections: FarmerCollection[]
  upcoming_appointments: FarmerAppointment[]
  recent_notifications: FarmerNotification[]
  last_completed_payment?: FarmerPayment | null
}

export type FarmerWorkspace = {
  profile: FarmerProfile
  dashboard: FarmerDashboard
  collections: FarmerCollection[]
  payments: FarmerPayment[]
  passbook: { opening_balance: DemoAmount; closing_balance: DemoAmount; entries: FarmerLedgerEntry[] }
  products: FarmerProduct[]
  coupons: FarmerCoupon[]
  cart: FarmerCart
  orders: FarmerOrder[]
  livestock: FarmerLivestock[]
  appointments: FarmerAppointment[]
  notifications: FarmerNotification[]
  settings: FarmerSettings
  news: FarmerNewsItem[]
  schemes: FarmerScheme[]
  support_tickets: FarmerSupportTicket[]
  chat_history: FarmerChatMessage[]
  reports: FarmerReport
  app_version: string
  demo_label: string
}

export const farmerWorkspaceKey = '/farmers/me/workspace'

const localDemoWorkspace = {
  profile: { id: 'demo-farmer', farmer_id: 'KL-FAR-0426', full_name: 'Ramesh Kumar', mobile_number: '+91-00000-04260', society: 'Karnataka Milk Federation Demo Society', collection_center_id: 'demo-center', collection_center: 'Maddur Demo Collection Center', preferred_language: 'en', status: 'active', demo_account: true },
  dashboard: { today: '2026-10-31', today_quantity: '24.5 L', today_amount: '₹882', morning_quantity: '13.2 L', evening_quantity: '11.3 L', current_month_quantity: '612 L', current_month_earnings: '₹22,032', total_earnings: '₹1,84,260', paid_amount: '₹1,70,000', pending_amount: '₹14,260', average_fat: '4.1%', average_snf: '8.6%', active_coupon_count: 2, unread_notifications: 3, recent_collections: [], upcoming_appointments: [], recent_notifications: [], last_completed_payment: null },
  collections: [], payments: [], passbook: { opening_balance: '₹0', closing_balance: '₹14,260', entries: [] }, products: [], coupons: [], cart: { items: [], subtotal: '₹0', discount: '₹0', tax: '₹0', total: '₹0' }, orders: [], livestock: [], appointments: [], notifications: [], settings: { ui_preferences: { theme: 'system', font_size: 'normal', contrast: 'standard', language: 'en' } }, news: [], schemes: [], support_tickets: [], chat_history: [], reports: { total_sessions: 0, total_quantity: '0 L', total_earnings: '₹0', average_fat: '0%', average_snf: '0%', by_milk_type: {}, by_shift: {}, monthly: [], collections: [] }, app_version: 'demo', demo_label: 'DEMO ACCOUNT — SIMULATED DATA',
} as unknown as FarmerWorkspace

export const fetchFarmerWorkspace = () => isDemoTransportEnabled() ? Promise.resolve(localDemoWorkspace) : apiClient.get<FarmerWorkspace>(farmerWorkspaceKey)
