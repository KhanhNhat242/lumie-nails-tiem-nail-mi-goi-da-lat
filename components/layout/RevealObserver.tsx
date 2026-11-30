'use client'

import { useEffect } from 'react'

/**
 * Kích hoạt hệ animation [data-reveal] trong globals.css:
 * thêm .is-revealed khi phần tử vào khung nhìn. Theo dõi cả phần tử
 * được render thêm sau này (đổi bộ lọc gallery, "Xem thêm").
 */
export default function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    const observeAll = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))
    }
    observeAll(document)

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) =>
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            if (node.matches('[data-reveal]')) io.observe(node)
            observeAll(node)
          }
        }),
      )
    })
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])

  return null
}
