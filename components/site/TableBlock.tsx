// The one table renderer every page uses (home, privacy, the guides):
// caption, columns, rows, and the optional per-row source link.
import { InlineText } from "./InlineText";
import type { PageTable } from "../../lib/content";

export default function TableBlock({ table }: { table: PageTable }) {
  const checked = table.lastCheckedAt ? table.lastCheckedAt.slice(0, 10) : null;
  return (
    <div className="table-wrap">
      <table className="ss-table">
        {table.caption ? (
          <caption>
            {table.caption}
            {checked ? (
              <>
                （<time dateTime={checked}>核对于 {checked}</time>）
              </>
            ) : null}
          </caption>
        ) : null}
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.cells.map((cell, j) => (
                <td key={j}>
                  <InlineText text={cell} />
                  {j === row.cells.length - 1 && row.sourceUrl ? (
                    <>
                      {" "}
                      <a
                        className="src-link"
                        href={row.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={row.sourceLabel ?? "万年历来源"}
                      >
                        {row.sourceLabel ?? "万年历来源"}
                      </a>
                    </>
                  ) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
