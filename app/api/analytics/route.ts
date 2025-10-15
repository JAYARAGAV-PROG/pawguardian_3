import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  const totalDonors     = await prisma.donorListing.count()
  const totalRecipients = await prisma.recipientRequest.count()
  const completedCases  = await prisma.case.count({ where: { status: 'COMPLETED' } })

  // time series: completed per day (last 60)
  const since = new Date(Date.now() - 60*24*3600*1000)
  const rows = await prisma.case.findMany({
    where: { status: 'COMPLETED', performedAt: { gte: since } },
    select: { performedAt: true }, orderBy: { performedAt: 'asc' }
  })
  const series: Record<string, number> = {}
  rows.forEach(r => {
    const d = r.performedAt?.toISOString().slice(0,10) ?? ''
    series[d] = (series[d] ?? 0) + 1
  })

  return NextResponse.json({ totals: { totalDonors, totalRecipients, completedCases }, series })
}
