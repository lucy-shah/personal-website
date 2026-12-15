import portfolioPreview from '../assets/portfolioWebIMG.png'
import huskyClubQuestPreview from '../assets/huksyCQIMG.png'
import yujiIcon from '../assets/projects/yuji/yuji-icon.png'
import railAccessMap from '../assets/projects/transit/rail-access-map.png'
import accessByNeighborhood from '../assets/projects/transit/access-by-neighborhood.png'
import transitErd from '../assets/projects/transit/erd.png'
import crashesByIncome from '../assets/projects/transit/crashes-by-income.png'
import fareIncreaseRidership from '../assets/projects/transit/fare-increase-ridership.png'
import linkPassCost from '../assets/projects/transit/linkpass-cost.png'
import stationsByRace from '../assets/projects/transit/stations-by-race.png'

// links:   buttons under the description. `download: 'name.pdf'` downloads the file instead of opening it.
// repo:    clicking the preview image opens this link.
// gallery: optional images shown under the description; click one to see it full size.
const projects = [
  {
    slug: 'boston-transit',
    title: 'Boston Public Transit Analysis',
    detail: 'Databases course project · Fall 2026',
    description: 'A MySQL database that joins eight public datasets to ask whether Boston’s transit serves the people who rely on it most.',
    overview:
      'With three teammates, I built a 12-table MySQL database that links MBTA, Bluebikes, Vision Zero crash, and U.S. Census data through census tracts and neighborhoods. We found that low-income tracts average about 36% more pedestrian and bike crashes than higher-income tracts.',
    highlights: [
      'Designed the entity-relationship diagram for the 12-table schema, built around census tracts because our sources share no common IDs.',
      'Wrote the load scripts that import the cleaned data into MySQL, plus Python cleaning scripts with pandas and geopandas.',
      'Wrote five SQL queries on transit access and two reusable views that label each tract’s rail access and its crash rate.',
      'Found 10 priority tracts with no rail station, above-average transit use, and above-average crash rates.',
      'Made the rail access map and neighborhood access chart, and wrote the report’s database design and methods sections.',
    ],
    stack: 'MySQL · SQL · Python · pandas · geopandas · matplotlib',
    previewImage: railAccessMap,
    previewAlt: 'Map of Boston census tracts colored by rail access, with 10 priority tracts outlined',
    links: [
      { label: 'Download the report', href: `${import.meta.env.BASE_URL}Boston-Transit-Report.pdf`, download: 'Boston-Transit-Report.pdf' },
      { label: 'View the repo', href: 'https://github.com/yalk2007/databases-transit-proj' },
    ],
    repo: 'https://github.com/yalk2007/databases-transit-proj',
    gallery: [
      { src: accessByNeighborhood, alt: 'Stacked bar chart of Boston residents by rail access in their census tract, per neighborhood', caption: 'Where residents live, by rail access' },
      { src: crashesByIncome, alt: 'Bar chart: lower-income tracts average 64 pedestrian and bike crashes, higher-income tracts 47', caption: '36% more crashes in lower-income tracts' },
      { src: fareIncreaseRidership, alt: 'Line chart of subway and bus weekday ridership from July 2018 to February 2020, flat across the July 2019 fare increase', caption: 'Ridership held steady after the 2019 fare increase' },
      { src: linkPassCost, alt: 'Bar chart of a monthly LinkPass as a share of median monthly income by neighborhood, highest in Roxbury at 2.05%', caption: 'What a LinkPass costs, as a share of income' },
      { src: stationsByRace, alt: 'Bar chart: majority-white tracts average 2.6 stations, majority people-of-color tracts 1.8', caption: 'Stations per tract by racial majority' },
      { src: transitErd, alt: 'Entity-relationship diagram of the 12-table transit database', caption: 'The 12-table schema' },
    ],
    accent: 'project-accent-lilac',
  },
  {
    slug: 'yuji',
    title: 'Yuji',
    detail: 'Forge software team · Sep–Dec 2026',
    description: 'A social travel app for sharing and discovering real, rated trips and itineraries from around the world.',
    overview:
      'On a nine-person Forge team, I worked across the backend and the mobile app for Yuji, a place to find where to go and what to do there, based on trips other travelers have actually taken.',
    highlights: [
      'Designed the user and auth schema and built the NestJS endpoints for sign-up, onboarding, and deleting an account, using Clerk for authentication.',
      'Built the map backend: one endpoint returns up to 300 pins for any viewport and groups them into clusters in SQL, using a GiST index on location.',
      'Built the live map in the app with Mapbox, with friends and category filters, a place sheet, and a map of any one traveler’s places.',
      'Designed the schema and API contract for shared trips, with collaborator roles and permission checks on every endpoint.',
      'Wrote one cursor pagination helper that replaced four separate implementations across every list endpoint.',
      'Rebuilt sign-in, search results and filters, and the Saved tab to match the Figma designs.',
    ],
    stack: 'TypeScript · React Native (Expo) · NestJS · PostgreSQL · Prisma · Clerk · Mapbox · AWS',
    previewImage: yujiIcon,
    previewAlt: 'The Yuji app icon',
    links: [
      { label: 'View the repo', href: 'https://github.com/Forge-NU/fall-26-sw-team-2' },
    ],
    repo: 'https://github.com/Forge-NU/fall-26-sw-team-2',
    accent: 'project-accent-gold',
  },
  {
    slug: 'husky-club-quest',
    title: 'Husky Club Quest',
    detail: 'Data and software project · Jan–May 2026',
    description: 'A searchable directory for discovering and rating Northeastern student organizations.',
    overview:
      'I built the data and backend foundation for a tool that helps Northeastern students find clubs that fit their interests.',
    highlights: [
      'Scraped and maintained a Supabase PostgreSQL database of 600+ student organizations.',
      'Built FastAPI endpoints for club search, filtering, and student-submitted ratings.',
      'Designed the database schema and SQL queries for club metadata and aggregated ratings.',
    ],
    stack: 'Python · FastAPI · PostgreSQL · Supabase · SQL',
    previewImage: huskyClubQuestPreview,
    previewAlt: 'Screenshot of the Husky Club Quest home page',
    accent: 'project-accent-blue',
  },
  {
    slug: 'personal-portfolio',
    title: 'Personal Portfolio',
    detail: 'Personal project · Jun 2026–Present',
    description: 'A multi-page portfolio for sharing my work, interests, and the ideas behind them.',
    overview:
      'I designed and built this site as a home for my projects and the things I’m curious about, with a visual style that feels personal while staying easy to explore.',
    highlights: [
      'Built with React and Vite, with dedicated pages for projects, resume, about, inspiration, and contact.',
      'Created responsive layouts, custom styling, and small animations throughout the site.',
      'Set up GitHub Actions to build and deploy the site to GitHub Pages.',
    ],
    stack: 'React · Vite · JavaScript · CSS · GitHub Pages',
    previewImage: portfolioPreview,
    previewAlt: 'Screenshot of Lucy Shah’s personal portfolio homepage',
    links: [
      { label: 'View the homepage', href: 'https://lucy-shah.github.io/personal-website/' },
    ],
    accent: 'project-accent-pink',
  },
]

export default projects
