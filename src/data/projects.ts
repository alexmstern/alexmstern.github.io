import ctaWaitTimesIcon from '../assets/cta-wait-times-icon.svg'
import dreamMistIcon from '../assets/dream-mist-icon.png'
import feebasFinderIcon from '../assets/feebas-finder-icon.png'
import trajectoidsIcon from '../assets/trajectoids-icon.webp'
import type { TechIconKey } from './techIcons'

export type Project = {
  name: string
  description: string
  siteHref?: string
  repoHref?: string
  icon: string
  tech: TechIconKey[]
  credit?: string
}

export const projects: Project[] = [
  {
    name: 'CTA Wait Times',
    description:
      "Measures how long riders really wait for Chicago's L trains compared with the schedule. A collector on Google Cloud saves train positions around the clock. Each morning, a pipeline works out when every train reached each station, compares the gaps with the timetable, and updates a live dashboard.",
    siteHref: 'https://alexstern.io/cta-data-analysis/',
    repoHref: 'https://github.com/alexmstern/cta-data-analysis',
    icon: ctaWaitTimesIcon,
    tech: ['python', 'dbt', 'bigquery', 'duckdb', 'terraform', 'googlecloud'],
  },
  {
    name: 'Dream Mist',
    description:
      "Reimplements Nintendo's discontinued GameSpy-based Wi-Fi Connection protocol in Swift, reviving server-side sync for the Pokémon Black/White and Black 2/White 2 games on real Nintendo DS hardware. Pairs the server with a SwiftUI dashboard for managing synced data, injecting custom content, and applying custom UI skins.",
    repoHref: 'https://github.com/alexmstern/dream-mist',
    icon: dreamMistIcon,
    tech: ['swift'],
  },
  {
    name: 'Trajectoids',
    description:
      'An interactive 3D playground for trajectoids, shapes carved so that they roll along a specific path. Draw any path on the floor and it carves the matching shape out of a sphere, then rolls it along your path. Based on Sobolev et al. (2023).',
    siteHref: 'https://alexstern.io/trajectoids/',
    repoHref: 'https://github.com/alexmstern/trajectoids',
    icon: trajectoidsIcon,
    tech: ['typescript', 'threejs', 'vite'],
  },
  {
    name: 'Feebas Finder',
    description:
      "Calculates a Nintendo DS game's daily RNG seed from two consecutive lottery numbers, then determines which lake tiles will spawn a specific rare species and highlights them on an interactive map. Built for Pokémon Diamond, Pearl, and Platinum.",
    siteHref: 'https://alexstern.io/feebas-finder',
    repoHref: 'https://github.com/alexmstern/feebas-finder',
    icon: feebasFinderIcon,
    tech: ['javascript', 'html', 'css'],
  },
]
