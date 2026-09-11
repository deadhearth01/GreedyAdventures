import Link from "next/link";

export default function DetailCrumbs({ items = [] }) {
  if (!items.length) return null;
  const collapse = items.length > 3;
  return <nav className="detailTrail" aria-label="Breadcrumb">
    <div className="container"><ol className="detailTrail__list">
      {items.map((crumb, index) => <li key={crumb.href || crumb.label} className={index === items.length - 1 ? "detailTrail__current" : collapse && index > 0 ? "detailTrail__middle" : undefined}>
        {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page" title={crumb.label}>{crumb.label}</span>}
        {index < items.length - 1 && <span className="detailTrail__sep" aria-hidden="true">›</span>}
      </li>)}
      {collapse && <li className="detailTrail__collapsed">
        <details><summary aria-label="Show intermediate breadcrumb pages">…</summary>
          <ul>{items.slice(1,-1).map(crumb => <li key={crumb.href || crumb.label}><Link href={crumb.href}>{crumb.label}</Link></li>)}</ul>
        </details><span className="detailTrail__sep" aria-hidden="true">›</span>
      </li>}
    </ol></div>
  </nav>;
}
