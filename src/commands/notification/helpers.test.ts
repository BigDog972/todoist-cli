import { describe, expect, it } from 'vitest'
import { formatRelativeTime } from './helpers.js'

describe('formatRelativeTime', () => {
    it('measures from the `now` it is given, not from the clock', () => {
        // A day before `now`, but weeks before the real clock, which would show the day (Nov 6).
        const createdAt = new Date('2026-11-07T03:00:00Z')
        const now = new Date('2026-11-08T03:00:00Z')

        expect(formatRelativeTime(createdAt, 'America/Chicago', now)).toBe('1d ago')
    })
})
