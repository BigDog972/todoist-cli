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
    // The received time is shown on the account's clock, so look the zone up while the
    // notification loads. `--json` prints the raw timestamp and needs no lookup.
    const [n, timezone] = await Promise.all([
        resolveNotification(idRef),
        options.json ? undefined : getAccountTimezone(),
    ])

    if (options.json) {
        console.log(JSON.stringify(stripInvitationSecret(n), null, 2))
        return
    }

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
