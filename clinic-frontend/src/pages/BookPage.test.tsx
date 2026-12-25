import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../services/apiClient'
import { createAppointment } from '../services/appointments'
import { getAvailability, getDentists, getServices } from '../services/catalogue'
import { availability, dentists, service } from '../test/fixtures'
import { renderRoute } from '../test/renderRoute'
import type { DayAvailability } from '../types/api'
import { CLINIC } from '../utils/clinic'

vi.mock('../services/catalogue')
vi.mock('../services/appointments')

const fillAndSubmit = async (time: string) => {
  const user = userEvent.setup()
  await user.click(await screen.findByRole('button', { name: time }))
  await user.type(screen.getByLabelText('Full name'), 'Test Person')
  await user.type(screen.getByLabelText('Phone'), '9800000000')
  await user.click(screen.getByRole('button', { name: 'Confirm appointment' }))
}

const makeDay = (date: string, isOpen: boolean): DayAvailability => ({
  date,
  slots: [
    {
      time: '10:00',
      status: isOpen ? 'open' : 'booked',
      doctorSlugs: isOpen ? ['dentist-a'] : [],
    },
  ],
})

describe('BookPage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(getServices).mockResolvedValue([service])
    vi.mocked(getDentists).mockResolvedValue(dentists)
    vi.mocked(getAvailability).mockResolvedValue(availability)
  })

  it('books a service with any dentist and shows the reference', async () => {
    vi.mocked(createAppointment).mockResolvedValue({
      reference: 'LO-ABC123',
      serviceName: 'Braces',
      doctorName: 'Dr. A',
      date: '2026-12-27',
      time: '10:00',
    })
    renderRoute('/book')
    await fillAndSubmit('10:00')

    expect(await screen.findByText('LO-ABC123')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Your appointment is booked' })).toHaveFocus()
    expect(createAppointment).toHaveBeenCalledExactlyOnceWith({
      serviceSlug: 'braces',
      date: '2026-12-27',
      time: '10:00',
      patientName: 'Test Person',
      phone: '9800000000',
    })
  })

  it('keeps typed details and refreshes times when the time was just taken', async () => {
    vi.mocked(createAppointment).mockRejectedValue(
      new ApiError('That time has just been booked.', 409, []),
    )
    renderRoute('/book?service=braces')
    await fillAndSubmit('10:00')

    expect(await screen.findByText('That time has just been booked.')).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('Test Person')
    expect(screen.getByRole('button', { name: '10:00' })).toHaveAttribute('aria-pressed', 'false')
    expect(getAvailability).toHaveBeenCalledTimes(2)
  })

  it('asks for the missing details and does not send anything', async () => {
    renderRoute('/book')
    await userEvent.click(await screen.findByRole('button', { name: 'Confirm appointment' }))

    expect(screen.getByText('Pick a time to continue.')).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveAccessibleDescription(/Enter your full name/)
    expect(screen.getByLabelText('Phone')).toBeInvalid()
    expect(createAppointment).not.toHaveBeenCalled()
  })

  it('shows only the times of the chosen dentist and their details', async () => {
    renderRoute('/book?dentist=dentist-b&date=2026-12-27&time=11:00')

    expect(await screen.findByRole('button', { name: '11:00' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.queryByRole('button', { name: '10:00' })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: '12:00 (booked)' })).toBeDisabled()
    expect(screen.getByRole('heading', { name: 'Dr. B' })).toBeInTheDocument()
  })

  it.each([
    ['the next open day', '2026-12-28', '2026-12-29', /so Tuesday,? 29 Dec is shown instead/],
    [
      'the first open day when none is later',
      '2026-12-30',
      '2026-12-27',
      /so Sunday,? 27 Dec is shown instead/,
    ],
  ])('moves from a full day to %s and says so', async (_, wanted, shown, message) => {
    vi.mocked(getAvailability).mockResolvedValue([
      makeDay('2026-12-27', true),
      makeDay('2026-12-28', false),
      makeDay('2026-12-29', true),
      makeDay('2026-12-30', false),
    ])
    renderRoute(`/book?service=braces&date=${wanted}&time=10:00`)

    expect(await screen.findByText(message)).toBeInTheDocument()
    expect(screen.getByLabelText('Date')).toHaveValue(shown)
    expect(screen.getByRole('button', { name: '10:00' })).toHaveAttribute('aria-pressed', 'false')
  })

  it.each(['garbage', '2020-01-01', '2026-13-45'])(
    'ignores the date %s from the link, and its time',
    async (date) => {
      renderRoute(`/book?service=braces&date=${date}&time=10:00`)

      expect(await screen.findByLabelText('Date')).toHaveValue('2026-12-27')
      expect(screen.getByRole('button', { name: '10:00' })).toHaveAttribute('aria-pressed', 'false')
      expect(screen.queryByText(/There is no open time/)).not.toBeInTheDocument()
      expect(screen.queryByText(/Invalid Date/)).not.toBeInTheDocument()
    },
  )

  it.each(['12:00', '25:99'])('ignores the time %s from the link', async (time) => {
    renderRoute(`/book?service=braces&date=2026-12-27&time=${time}`)

    expect(await screen.findByText(/, choose a time/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { pressed: true, name: /:/ })).not.toBeInTheDocument()
  })

  it('warns that the booking may be saved when no reply came', async () => {
    vi.mocked(createAppointment).mockRejectedValue(new ApiError('Offline.', null, []))
    renderRoute('/book')
    await fillAndSubmit('10:00')

    const warning = await screen.findByText(/may already be booked/)
    expect(warning).toHaveTextContent(CLINIC.phone)
    expect(screen.getByRole('button', { name: '10:00' })).toHaveAttribute('aria-pressed', 'false')
    expect(getAvailability).toHaveBeenCalledTimes(2)
  })

  it('keeps the taken message when the times cannot be loaded again', async () => {
    vi.mocked(getAvailability)
      .mockResolvedValueOnce(availability)
      .mockRejectedValue(new ApiError('Could not load times.', null, []))
    vi.mocked(createAppointment).mockRejectedValue(
      new ApiError('That time has just been booked.', 409, []),
    )
    renderRoute('/book')
    await fillAndSubmit('10:00')

    expect(await screen.findByText('Could not load times.')).toBeInTheDocument()
    expect(screen.getByText('That time has just been booked.')).toBeInTheDocument()
  })

  it('moves focus to the page heading for another booking', async () => {
    vi.mocked(createAppointment).mockResolvedValue({
      reference: 'LO-ABC123',
      serviceName: 'Braces',
      doctorName: 'Dr. A',
      date: '2026-12-27',
      time: '10:00',
    })
    renderRoute('/book')
    await fillAndSubmit('10:00')
    await userEvent.click(await screen.findByRole('button', { name: 'Book another appointment' }))

    expect(screen.getByRole('heading', { level: 1 })).toHaveFocus()
    expect(screen.getByLabelText('Full name')).toBeInTheDocument()
  })

  it('moves focus to the dentist list when it opens', async () => {
    renderRoute('/book?dentist=dentist-b')
    await userEvent.click(await screen.findByRole('button', { name: 'Choose another dentist' }))

    expect(screen.getByRole('radio', { name: /Dr. B/ })).toHaveFocus()
  })

  it('offers a retry when the options cannot be loaded', async () => {
    vi.mocked(getServices).mockRejectedValueOnce(new ApiError('Could not load.', null, []))
    renderRoute('/book')
    await userEvent.click(await screen.findByRole('button', { name: 'Try again' }))

    await waitFor(() => expect(screen.getByLabelText('Service')).toHaveValue('braces'))
  })
})
