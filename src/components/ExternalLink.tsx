/** Ссылка на внешний сайт: открывается в новой вкладке */
export function ExternalLink({ url, label }: { url: string; label: string }) {
  return (
    <a className="hover:underline" href={url} target="_blank" rel="noreferrer">
      {label} ↗
    </a>
  )
}
