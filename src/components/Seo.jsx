import { Helmet } from 'react-helmet-async'

export default function Seo({ title, description }) {
  const full = title ? `${title} | Velavan Solar Energy` : 'Velavan Solar Energy | Solar Installation in Vriddhachalam & Cuddalore'
  return (
    <Helmet>
      <title>{full}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
    </Helmet>
  )
}
