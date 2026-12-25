import { Time04Icon, User02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import './IssueMeta.css'

export function IssueMeta({ users, time }: { users: string; time: string }) {
  return (
    <div className="issue-meta">
      <span><HugeiconsIcon icon={User02Icon} size="1em" />{users}</span>
      <span><HugeiconsIcon icon={Time04Icon} size="1em" />{time}</span>
    </div>
  )
}
