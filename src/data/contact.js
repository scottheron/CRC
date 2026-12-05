// Company contact details: the single source for the home Contact tab,
// the Contact Us page and the footer block.
export const contact = {
  company: 'CRC Technologies Inc.',
  email: 'help@crctechs.com',
  mainNumber: '206.441.5042',
  phones: [
    { label: 'General Support', option: '1' },
    { label: 'Emergency Line', option: '9' },
    { label: 'Accounting Dept', option: '2' },
  ],
  fax: '206.374.2264',
  address: {
    street: '1125 N 140th St.',
    city: 'Seattle',
    state: 'WA',
    zip: '98133',
  },
  mapUrl:
    'https://www.google.com/maps/place/CRC+Technologies/@47.7303503,-122.3439311,15z/data=!4m5!3m4!1s0x0:0x26ef3d0de02efa91!8m2!3d47.7303503!4d-122.3439311',
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2683.6341019090737!2d-122.34611978359476!3d47.73035027919306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5490113ac83e9aff%3A0x5a4c66c8fbd63894!2s1125+N+140th+St%2C+Seattle%2C+WA+98133!5e0!3m2!1sen!2sus!4v1508356571765',
  remoteAccessUrl: 'https://crctechs.rmmservice.com/connect/',
}

export const formatAddress = ({ street, city, state, zip }) => `${street} ${city}, ${state} ${zip}`
export const telHref = (number) => `tel:+1${number.replace(/\D/g, '')}`
