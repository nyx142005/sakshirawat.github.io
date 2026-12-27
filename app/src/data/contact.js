export const EMAIL = 'svsrwork2005@gmail.com'

// GitHub Pages can't send mail, so FormSubmit (formsubmit.co) relays the form to EMAIL.
// The first message from a new site address makes FormSubmit email an activation link;
// nothing is delivered until that link is clicked once.
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${EMAIL}`
