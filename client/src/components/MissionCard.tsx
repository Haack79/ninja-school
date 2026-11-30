import type { Mission } from '@/types/mission'

type MissionCardProps = {
    mission: Mission
}

function formatMissionDate(value: string) {
    const date = new Date(value.includes('T') ? value : value.replace(' ', 'T'))
    if (Number.isNaN(date.getTime())) {
        return value
    }
    return date.toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    })
}

export const MissionCard = ({ mission }: MissionCardProps) => {
    return (
        <ul className="p-2 border-2 bg-emerald-950 text-amber-100">
            <li>{mission.name}</li>
            <li>{mission.description}</li>
            <li>{mission.difficulty}</li>
            <li>{mission.xp_reward}</li>
            <li>{mission.gold_reward}</li>
            <li>{formatMissionDate(mission.created_at)}</li>
        </ul>
    )
}
