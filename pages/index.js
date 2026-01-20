import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>
          I am drawn to the backend, specifically databases, user authentication, and logic. I enjoy the repetitive patterns and problem-solving involved, and believe focusing here is most beneficial for my future.
        </p>
        <p>
          My current focus is on learning React and JavaScript to strengthen my foundation in both frontend and backend development.
        </p>
        <p>
          I am interested in building smooth frontend animations and mastering how backends connect to external databases and services to work with the frontend.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}