import { Activity, AudioLines, Building2, CalendarDays, Check, RadioTower, Workflow } from 'lucide-react'

const screens = {
  iota: { className: 'iota', label: 'Building telemetry', metric: 'Energy usage', value: '24.8 kWh', icon: Building2, bars: [34, 50, 39, 60, 48, 75, 56, 82, 68, 93, 73, 85] },
  flipsight: { className: 'flipsight', label: 'Qualifications', metric: 'Training status', value: 'Overview', icon: Check },
  vessel: { className: 'vessel', label: 'Vessel analytics', metric: 'Speed over ground', value: '12.4 kn', icon: Activity, bars: [47, 41, 52, 47, 58, 55, 63, 72, 58, 76, 67, 79] },
  crew: { className: 'vessel', label: 'Crew transfers', metric: 'Operations', value: 'Daily log', icon: RadioTower },
  paaq: { className: 'paaq', label: 'Expert Q&A', metric: 'Conversations', value: 'Explore', icon: AudioLines },
  diabetes: { className: 'diabetes', label: 'Health education', metric: 'Learning', value: 'Your plan', icon: Activity },
  rpa: { className: 'automation', label: 'Bot modeling', metric: 'Automation', value: 'Workflow', icon: Workflow },
  unilinq: { className: 'campus', label: 'Campus life', metric: 'Communities', value: 'Upcoming events', icon: CalendarDays },
}

export default function ProjectVisual({ project }) {
  const { className, label, metric, value, icon: Icon, bars } = screens[project.id]
  return (
    <div className={'project-visual ' + className} aria-hidden="true">
      <div className="mockup">
        <div className="mockup-top"><Icon size={12} /><span>{label}</span><i /><i /><i /></div>
        <div className="mockup-body">
          <div className="mockup-rail"><i /><i /><i /><i /></div>
          <div className="mockup-main">
            <div className="mockup-metric">{metric}</div>
            <b>{value}</b>
            {bars
              ? <div className="mockup-chart">{bars.map((height, index) => <i key={index} style={{ height: height + '%' }} />)}</div>
              : <div className="mockup-list">{[0, 1, 2].map((row) => <div key={row}><i /><span /><b /></div>)}</div>}
          </div>
        </div>
      </div>
      <div className="visual-caption">Concept illustration</div>
    </div>
  )
}
