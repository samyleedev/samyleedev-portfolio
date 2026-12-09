import type { AppProps } from 'next/app'
import { DM_Sans, Indie_Flower } from 'next/font/google'
import '../styles/globals.css'

// polices auto-hébergées par Next.js : aucune requête vers Google à l'exécution
const sans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const hand = Indie_Flower({ subsets: ['latin'], weight: '400', variable: '--font-hand' })

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${sans.variable} ${hand.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  )
}
