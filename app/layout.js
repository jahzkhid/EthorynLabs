import './globals.css'
import { Providers } from './providers'

export const metadata = {
  title: 'EthorynLabs - AI-Powered Prediction Markets',
  description: 'Predict real-world asset prices on X Layer blockchain',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-background text-text">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
