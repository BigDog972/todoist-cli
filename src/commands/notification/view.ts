import { getAccountTimezone } from '../../lib/api/core.js'
import { formatDateTime } from '../../lib/dates.js'
import type { ViewOptions } from '../../lib/options.js'
import {
    formatNotificationDetails,
    formatRelativeTime,
    resolveNotification,
    stripInvitationSecret,
} from './helpers.js'

export async function viewNotification(idRef: string, options: ViewOptions): Promise<void> {
    const n = await resolveNotification(idRef)

    if (options.json) {
        console.log(JSON.stringify(stripInvitationSecret(n), null, 2))
        return
    }

    // The received time is shown on the account's clock. The zone is looked up after the
    // notification loads, not alongside it: the two requests show different spinner labels,
    // and parallel fetches for one view must not flash two. `--json` needs no lookup.
    const timezone = await getAccountTimezone()

    console.log(`Type:       ${n.type}`)
    if (n.fromUser?.name || n.fromUser?.email) {
        const fromParts = [n.fromUser.name, n.fromUser.email].filter(Boolean)
        console.log(`From:       ${fromParts.join(' - ')}`)
    }
    if (n.project?.name) {
        console.log(`Project:    ${n.project.name}`)
    }
    if (n.task?.content) {
        console.log(`Task:       ${n.task.content}`)
    }
    console.log(
        `Received:   ${formatRelativeTime(n.createdAt, timezone)} (${formatDateTime(n.createdAt, timezone)})`,
    )
    console.log(`Status:     ${n.isUnread ? 'Unread' : 'Read'}`)

    console.log('')
    console.log(formatNotificationDetails(n))

    if (n.type === 'share_invitation_sent') {
        console.log('')
        console.log('Actions:')
        console.log(`  td notification accept id:${n.id}`)
        console.log(`  td notification reject id:${n.id}`)
    }
}
