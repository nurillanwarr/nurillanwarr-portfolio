import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export interface DayData {
  date: string
  count: number
  level: number
  dayOfWeek: number
  weekIndex: number
  monthName: string
}

export interface ContributionsPayload {
  username: string
  total: number
  longestStreak: number
  activeDaysPercent: number
  days: DayData[]
}

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
]

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
}

const GITHUB_GRAPHQL_QUERY = `
  query($username: String!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export async function GET() {
  const username = "nurillanwarr"
  const token = process.env.GITHUB_TOKEN

  try {
    let total = 0
    const days: DayData[] = []

    if (token) {
      // 1. Resmi: GitHub GraphQL API (real-time, akurat, dukung private contributions)
      const res = await fetch("https://api.github.com/graphql", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: GITHUB_GRAPHQL_QUERY,
          variables: { username },
        }),
        signal: AbortSignal.timeout(6000),
        next: { revalidate: 300 }, // refresh tiap 5 menit
      })

      if (!res.ok) throw new Error(`GitHub GraphQL error: ${res.status}`)
      const json = await res.json()
      const calendar = json?.data?.user?.contributionsCollection?.contributionCalendar
      if (!calendar) throw new Error("Invalid GraphQL response")

      total = Number(calendar.totalContributions) || 0

      calendar.weeks.forEach(
        (
          week: {
            contributionDays: {
              date: string
              contributionCount: number
              contributionLevel: string
              weekday: number
            }[]
          },
          weekIndex: number
        ) => {
          for (const d of week.contributionDays) {
            const dateObj = new Date(`${d.date}T00:00:00`)
            days.push({
              date: formatDate(dateObj),
              count: Number(d.contributionCount) || 0,
              level: LEVEL_MAP[d.contributionLevel] ?? 0,
              dayOfWeek: d.weekday,
              weekIndex,
              monthName: MONTH_NAMES[dateObj.getMonth()],
            })
          }
        }
      )
    } else {
      // 2. Fallback jika GITHUB_TOKEN belum diisi
      const res = await fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        {
          signal: AbortSignal.timeout(6000),
          next: { revalidate: 300 },
        }
      )
      if (!res.ok) throw new Error(`Fallback API error: ${res.status}`)
      const data = await res.json()
      const raw: { date: string; count: number; level: number }[] = data.contributions || []
      total = Number(data.total?.lastYear) || 0

      let weekIndex = 0
      raw.forEach((item, i) => {
        const dateObj = new Date(`${item.date}T00:00:00`)
        const dayOfWeek = dateObj.getDay()
        if (i > 0 && dayOfWeek === 0) weekIndex++
        days.push({
          date: formatDate(dateObj),
          count: Number(item.count) || 0,
          level: Math.min(Math.max(Number(item.level) || 0, 0), 4),
          dayOfWeek,
          weekIndex,
          monthName: MONTH_NAMES[dateObj.getMonth()],
        })
      })
    }

    // Hitung streak terpanjang & persentase hari aktif
    let longestStreak = 0
    let tempStreak = 0
    let activeDays = 0
    for (const d of days) {
      if (d.count > 0) {
        activeDays++
        tempStreak++
        if (tempStreak > longestStreak) longestStreak = tempStreak
      } else {
        tempStreak = 0
      }
    }

    const payload: ContributionsPayload = {
      username,
      total: total || days.reduce((sum, d) => sum + d.count, 0),
      longestStreak,
      activeDaysPercent: days.length > 0 ? Math.round((activeDays / days.length) * 100) : 0,
      days,
    }

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
        "X-Content-Type-Options": "nosniff",
      },
    })
  } catch (error) {
    console.error("Failed to fetch GitHub contributions:", error)
    return NextResponse.json(
      {
        error: "Fallback data",
        username,
        total: 0,
        longestStreak: 0,
        activeDaysPercent: 0,
        days: [],
      },
      { status: 200 }
    )
  }
}