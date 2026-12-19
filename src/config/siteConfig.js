export const siteConfig = {
  siteName: import.meta.env.VITE_SITE_NAME || 'Estate',
  contactEmail:
    import.meta.env.VITE_CONTACT_EMAIL || 'concierge@estate-residences.example',
  contactPhone:
    import.meta.env.VITE_CONTACT_PHONE || '+1 (415) 555-0194',
  web3FormsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
}
