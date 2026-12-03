import site from '@/site.config.json';
import { collections, items, label, titleOf, imageOf, summaryOf } from '@/lib/content';

export default function Home() {
  const cols = collections();
  return (
    <>
      <section className="hero"><h1>{site.name}</h1><p>{site.description}</p></section>
      {cols.map((c) => {
        const list = items(c).slice(0, 3);
        return (
          <section key={c} className="block">
            <div className="blockhead"><h2>{label(c)}</h2><a href={`/${c}`}>See all</a></div>
            <div className="grid">{list.map((x) => (
              <a key={x.slug} href={`/${c}/${x.slug}`} className="card">
                {imageOf(x) && <img src={imageOf(x)} alt="" loading="lazy" />}
                <h3>{titleOf(x)}</h3>{summaryOf(x) && <p>{summaryOf(x)}</p>}
              </a>))}</div>
          </section>
        );
      })}
      {!cols.length && <p className="empty">Add content in content/&lt;collection&gt;/ to see it here.</p>}
    </>
  );
}
