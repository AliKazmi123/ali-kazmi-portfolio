import { useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, ChevronDown, Github } from 'lucide-react'
import snapshot from '../../data/contributions.json'
import { profile, repositories } from '../../data/content'

const endpoint = 'https://github-contributions-api.jogruber.de/v4/AliKazmi123'
const weekdayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const formatMonth = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' })
const formatDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })
const utcDate = (date) => new Date(date + 'T00:00:00Z')
const dayLength = 86_400_000
const rollingPeriod = 'recent'

function formatDay(day) {
  return formatDate.format(utcDate(day.date)) + ' · ' + day.count + (day.count === 1 ? ' contribution' : ' contributions')
}

function groupWeeks(days, year) {
  const leading = utcDate(days[0].date).getUTCDay()
  const trailing = year === rollingPeriod ? 0 : (utcDate(year + '-12-31') - utcDate(days.at(-1).date)) / dayLength
  const cells = [...Array(leading).fill(null), ...days, ...Array(trailing).fill(null)]
  return Array.from({ length: Math.ceil(cells.length / 7) }, (_, index) => cells.slice(index * 7, index * 7 + 7))
}

function validDays(days) {
  return Array.isArray(days) && days.length >= 365 && days.every((day) =>
    day && /^\d{4}-\d{2}-\d{2}$/.test(day.date) && Number.isInteger(day.count) && day.count >= 0 && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4,
  )
}

function useContributions() {
  const [history, setHistory] = useState({ ...snapshot, live: false })

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 6500)
    async function refresh() {
      try {
        const response = await fetch(endpoint, { signal: controller.signal })
        if (!response.ok) return
        const { contributions } = await response.json()
        if (!validDays(contributions) || controller.signal.aborted) return

        const today = new Date().toISOString().slice(0, 10)
        const liveDays = contributions.filter((day) => day.date <= today).sort((first, second) => first.date.localeCompare(second.date))
        const through = liveDays.at(-1)?.date
        if (!through || through < snapshot.through) return

        const byDate = new Map(snapshot.days.map((day) => [day.date, day]))
        liveDays.forEach((day) => byDate.set(day.date, day))
        const days = [...byDate.values()].sort((first, second) => first.date.localeCompare(second.date))
        setHistory({ days, through, live: true })
      } catch {
        // The bundled GitHub history keeps all verified years available offline.
      } finally {
        clearTimeout(timeout)
      }
    }
    refresh()
    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])
  return history
}

export default function GitHubActivity() {
  const history = useContributions()
  const [year, setYear] = useState(rollingPeriod)
  const [selected, setSelected] = useState(null)
  const [tabDate, setTabDate] = useState(null)
  const cellRefs = useRef(new Map())

  const years = useMemo(() => [...new Set(history.days.map((day) => day.date.slice(0, 4)))].reverse(), [history.days])
  const days = useMemo(() => {
    if (year !== rollingPeriod) return history.days.filter((day) => day.date.startsWith(year))
    const endDate = utcDate(history.through)
    endDate.setUTCFullYear(endDate.getUTCFullYear() - 1)
    const start = endDate.toISOString().slice(0, 10)
    return history.days.filter((day) => day.date >= start)
  }, [history, year])
  const weeks = useMemo(() => groupWeeks(days, year), [days, year])
  const total = days.reduce((sum, day) => sum + day.count, 0)
  const displayDay = days.find((day) => day.date === selected)
  const summary = history.live ? 'Live GitHub data' : 'Snapshot through ' + formatDate.format(utcDate(history.through))
  const tabStop = days.some((day) => day.date === tabDate) ? tabDate : days.at(-1).date
  const periodLabel = year === rollingPeriod ? 'Past 12 months' : year
  const githubUrl = year === rollingPeriod ? profile.github : profile.github + '?tab=overview&from=' + year + '-01-01&to=' + year + '-12-31'

  function moveFocus(event, day) {
    const offsets = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }
    const offset = offsets[event.key]
    if (offset === undefined) return
    event.preventDefault()
    const index = days.findIndex((entry) => entry.date === day.date)
    const next = days[Math.max(0, Math.min(days.length - 1, index + offset))]
    cellRefs.current.get(next.date)?.focus()
  }

  return (
    <section className="calendar-card" id="github" aria-labelledby="github-title">
      <div className="calendar-heading">
        <div className="calendar-title">
          <span className="calendar-mark"><Github size={20} aria-hidden="true" /></span>
          <div><h2 id="github-title">GitHub activity</h2><p aria-live="polite"><strong>{total.toLocaleString('en-US')}</strong> contributions · {periodLabel}</p></div>
        </div>
        <div className="calendar-controls">
          <label htmlFor="contribution-year">Year</label>
          <div className="calendar-select">
            <select id="contribution-year" value={year} onChange={(event) => {
              setYear(event.target.value)
              setSelected(null)
              setTabDate(null)
            }}>
              <option value={rollingPeriod}>Past 12 months</option>
              {years.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <ChevronDown size={14} aria-hidden="true" />
          </div>
          <a className="text-link" href={githubUrl + '#js-contribution-activity'} target="_blank" rel="noreferrer"><Github size={16} /> View on GitHub</a>
        </div>
      </div>
      <div className="calendar-scroll" key={year} tabIndex={0} aria-label="GitHub contribution calendar, scroll to see all weeks">
        <table className="calendar" aria-label={'Daily GitHub contributions · ' + periodLabel}>
          <thead><tr><td />{weeks.map((week, index) => {
            const newMonth = week.find((day) => day?.date.endsWith('-01')) ?? (index === 0 ? week.find(Boolean) : null)
            return <td key={index}>{newMonth && index < weeks.length - 2 && <span>{formatMonth.format(utcDate(newMonth.date))}</span>}</td>
          })}</tr></thead>
          <tbody>{weekdayLabels.map((label, row) => (
            <tr key={label}>
              <th scope="row"><span className={row % 2 === 1 ? undefined : 'sr-only'}>{label}</span></th>
              {weeks.map((week, index) => {
                const day = week[row]
                return <td key={index}>{day && (
                  <button className={'day level-' + day.level} title={formatDay(day)} aria-label={formatDay(day)} aria-pressed={selected === day.date} tabIndex={tabStop === day.date ? 0 : -1}
                    ref={(element) => { if (element) cellRefs.current.set(day.date, element); else cellRefs.current.delete(day.date) }}
                    onPointerEnter={() => setSelected(day.date)}
                    onFocus={() => { setSelected(day.date); setTabDate(day.date) }}
                    onKeyDown={(event) => moveFocus(event, day)}
                    onClick={() => setSelected(day.date)} />
                )}</td>
              })}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <div className="calendar-footer">
        <span>{displayDay ? formatDay(displayDay) : summary}</span>
        <div className="legend" aria-label="Contribution intensity from less to more"><span>Less</span>{[0, 1, 2, 3, 4].map((level) => <i className={'level-' + level} key={level} />)}<span>More</span></div>
      </div>
      <p className="calendar-scroll-note">Scroll across to see all weeks</p>
    </section>
  )
}

export function GitHubRepositories() {
  return (
    <section className="repo-grid" aria-label="Selected GitHub repositories">
      {repositories.map((repository) => (
        <a className="repo-card" key={repository.name} href={profile.github + '/' + repository.name} target="_blank" rel="noreferrer">
          <div><BookOpen size={17} aria-hidden="true" /><h3>{repository.name}</h3></div>
          <p>{repository.description}</p>
          <span><i />{repository.language}</span>
        </a>
      ))}
    </section>
  )
}
