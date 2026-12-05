// Home page slider. `title` and `caption` are arrays of [text, emphasized] parts;
// emphasized parts use the bold "Colaborate Medium" face like the original theme.
export const slides = [
  {
    image: '/images/slides/washington-company.jpg',
    alt: 'A Washington Company',
    to: '/who-is-crc',
    title: [['A '], ['Washington ', true], ['Company']],
    caption: [['Since 1998']],
  },
  {
    image: '/images/slides/managed-services.jpg',
    alt: 'Managed Services',
    to: '/managed-services',
    title: [['Managed ', true], ['Services']],
    caption: [['Run '], ['your ', true], ['business, let us run your network.']],
    imageRight: true,
  },
  {
    image: '/images/slides/products-and-services.jpg',
    alt: 'Products and Services',
    to: '/services',
    title: [['Products and '], [' Services', true]],
    caption: [['We offer solutions']],
    imageRight: true,
  },
  {
    image: '/images/slides/dia.jpg',
    alt: 'DIA',
    to: '/dia-dental-integrator-association',
    title: [['DIA']],
    caption: [['Dental Integrator ', true], ['Association Network of Dental Integrators']],
    imageRight: true,
  },
  {
    image: '/images/slides/mission.jpg',
    alt: 'Our Mission',
    to: '/who-is-crc/mission-statement',
    title: [['Our '], ['Mission ', true]],
    caption: [['keep the technology in your office '], ['working.', true]],
  },
]

export const SLIDE_INTERVAL_MS = 4000
