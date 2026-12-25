import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiError } from '../services/apiClient'
import { getAvailability, getService } from '../services/catalogue'
import { availability, serviceDetail } from '../test/fixtures'
import { renderRoute } from '../test/renderRoute'

vi.mock('../services/catalogue')

describe('ServicePage', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(getAvailability).mockResolvedValue(availability)
  })

  it('explains first, then lists the dentists, and ends with common questions', async () => {
    vi.mocked(getService).mockResolvedValue(serviceDetail)
    renderRoute('/services/braces')
    await screen.findByRole('heading', { level: 1, name: 'Braces' })

    const main = screen.getByRole('main')
    const headings = [...main.querySelectorAll('h2')].map((heading) => heading.textContent)
    expect(headings).toEqual([
      'What it is',
      'Why it is needed',
      'What happens, step by step',
      'Before you come',
      'After your visit',
      'Dentists for braces',
      'Common questions',
    ])
    expect(within(main).getByRole('link', { name: 'Book an appointment' })).toHaveAttribute(
      'href',
      '/book?service=braces',
    )
  })

  it('shows a clear page for an unknown service', async () => {
    vi.mocked(getService).mockRejectedValue(new ApiError('Service not found.', 404, []))
    renderRoute('/services/unknown')

    expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
