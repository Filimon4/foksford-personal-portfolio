import { useEffect, useState } from 'react'

/** Якорь раздела, который сейчас читает посетитель */
export function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState(ids[0])
  const key = ids.join()

  useEffect(() => {
    const update = () => {
      const sections = key.split(',').flatMap((id) => document.getElementById(id) ?? [])
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1
      // Нижние разделы не всегда доезжают до шапки, поэтому внизу страницы верим якорю из адреса
      const target = sections.find(({ id }) => `#${id}` === window.location.hash)
      let active
      if (atBottom && target && target.getBoundingClientRect().top >= 0) {
        active = target
      } else if (window.scrollY === 0) {
        active = sections[0]
      } else if (atBottom) {
        active = sections.at(-1)
      } else {
        active = sections.findLast(
          (section) => section.getBoundingClientRect().top <= parseFloat(getComputedStyle(section).scrollMarginTop) + 1,
        )
      }
      setActiveId((active ?? sections[0])?.id)
    }

    update()
    const events = ['scroll', 'resize', 'hashchange'] as const
    events.forEach((event) => window.addEventListener(event, update, { passive: true }))
    return () => events.forEach((event) => window.removeEventListener(event, update))
  }, [key])

  return activeId
}
