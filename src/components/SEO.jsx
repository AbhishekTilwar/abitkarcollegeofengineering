import { Helmet } from 'react-helmet-async';
import { COLLEGE } from '../data/college';

export default function SEO({ title, description, path = '' }) {
  const fullTitle = title
    ? `${title} | ${COLLEGE.shortName}`
    : `${COLLEGE.shortName} | ${COLLEGE.name}`;
  const desc = description || COLLEGE.tagline;
  const url = `https://aacoep.edu.in${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
