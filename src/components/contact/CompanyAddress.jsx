import { contact, formatAddress } from '../../data/contact'

/** Company name, main phone lines and address, for the footer band. */
export default function CompanyAddress({ headingClassName }) {
  const { company, mainNumber, phones, address } = contact
  const lines = phones.filter((phone) => phone.label !== 'Accounting Dept')
  return (
    <>
      <h3 className={headingClassName}>{company}</h3>
      <p>
        {lines.map((phone) => (
          <span key={phone.label}>
            {phone.label === 'General Support' ? 'Phone' : phone.label} {mainNumber} Opt {phone.option}
            <br />
          </span>
        ))}
        {formatAddress(address)}
      </p>
    </>
  )
}
