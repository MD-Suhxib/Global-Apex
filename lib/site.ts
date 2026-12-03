export const COMPANY_NAME = "Global Apex"

export const PRIMARY_PHONE = "918123409596"
export const SECONDARY_PHONE = "918618271718"
export const WHATSAPP_NUMBER = PRIMARY_PHONE

export const EMAILS = ["globalapex.exports@gmail.com", "info@globalapexs.com"]

export const PHONES = [
  { raw: PRIMARY_PHONE, label: "+91 8123409596" },
  { raw: SECONDARY_PHONE, label: "+91 8618271718" },
]

export const BUSINESS_HOURS = "Mon - Sat: 9AM - 6PM"

export const SOCIAL_LINKS = [
  { name: "Instagram", href: "https://www.instagram.com/global.apex_?igsh=MWF5d3V4NDkzaDgwaA==" },
  { name: "Twitter", href: "#" },
  { name: "Facebook", href: "#" },
  { name: "LinkedIn", href: "#" },
]

export const QUOTE_MESSAGE = `Hello ${COMPANY_NAME}! I'm interested in getting a quote for your premium granite and marble products. Please provide more information about pricing and availability.`

export const CONSULTATION_MESSAGE = `Hello ${COMPANY_NAME}! I'd like to schedule a consultation for my project. Please let me know your available time slots.`

export const GENERAL_MESSAGE = `Hello ${COMPANY_NAME}! I would like to know more about your products and services.`

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function openWhatsApp(message: string) {
  window.open(whatsappUrl(message), "_blank")
}

export const NAV_LINKS = [
  { name: "Home", href: "/#home" },
  { name: "About us", href: "/#about" },
  { name: "Products", href: "/#projects" },
  { name: "Work", href: "/work" },
  { name: "Contact", href: "/#contact" },
]
