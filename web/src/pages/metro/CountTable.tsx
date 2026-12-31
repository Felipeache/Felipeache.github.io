/** Counts per month or per year, newest first. */
export function CountTable({ title, counts, empty }: { title: string; counts: Record<string, number>; empty: string }) {
  const keys = Object.keys(counts).reverse();
  return (
    <div>
      <h3>{title}</h3>
      {keys.length ? (
        <table className="count-table">
          <thead><tr><th /><th /></tr></thead>
          <tbody>{keys.map(key => <tr key={key}><td>{key}</td><td>{counts[key]}</td></tr>)}</tbody>
        </table>
      ) : <p className="muted">{empty}</p>}
    </div>
  );
}
