const BOOKING_EMAIL = 'jithin396@gmail.com'

const CLASS_OPTIONS = [
  {
    name: 'Online class',
    price: '₹399 / hour',
    detail: 'Live chess class online, from anywhere.',
    subject: 'Chess class booking — online (₹399 / hour)',
  },
  {
    name: 'Offline class',
    price: '₹599 / hour',
    detail: 'In-person chess class in and around Trivandrum city.',
    subject: 'Chess class booking — offline (₹599 / hour)',
  },
] as const

function buildBookingMailto(option: (typeof CLASS_OPTIONS)[number]): string {
  const body = [
    `Hi, I would like to book an ${option.name.toLowerCase()} (${option.price}).`,
    '',
    'Name:',
    'Preferred date and time:',
    'Phone number:',
  ].join('\n')

  const subject = encodeURIComponent(option.subject)
  const encodedBody = encodeURIComponent(body)

  return `mailto:${BOOKING_EMAIL}?subject=${subject}&body=${encodedBody}`
}

export function ClassBooking() {
  return (
    <section className="dashboard-card" aria-labelledby="class-booking-heading">
      <h2 id="class-booking-heading">Book a class</h2>

      <ul className="booking-options">
        {CLASS_OPTIONS.map((option) => (
          <li key={option.name}>
            <a className="booking-button" href={buildBookingMailto(option)}>
              <span className="booking-button-name">{option.name}</span>
              <span className="booking-button-price">{option.price}</span>
              <span className="booking-button-detail">{option.detail}</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="booking-note">
        Opens your email app to send a booking request to {BOOKING_EMAIL}.
      </p>
    </section>
  )
}
