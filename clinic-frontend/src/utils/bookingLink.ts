interface BookingChoice {
  service?: string
  dentist?: string
  date?: string
  time?: string
}

/** Address of the booking page with these choices already made. */
export function bookingLink(choice: BookingChoice): string {
  const query = new URLSearchParams(
    Object.entries(choice).filter((entry): entry is [string, string] => Boolean(entry[1])),
  )
  return `/book?${query}`
}
