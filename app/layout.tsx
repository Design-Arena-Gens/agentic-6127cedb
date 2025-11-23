import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'بوصلة الحياة - Storyboard',
  description: '7 خطوات تعيد توازنك وتفتح لك باب الازدهار',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  )
}
