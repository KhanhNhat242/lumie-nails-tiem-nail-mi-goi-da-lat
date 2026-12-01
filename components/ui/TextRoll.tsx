import { Fragment } from 'react'

/** Một đoạn chữ của tiêu đề: có thể in nghiêng, có thể ngắt dòng sau nó ở desktop */
export type RollSegment = {
  text: string
  italic?: boolean
  /** Ngắt dòng sau đoạn này từ breakpoint lg (thay cho dấu cách) */
  breakAfterLg?: boolean
}

/** Độ trễ giữa 2 chữ cái liền nhau (ms) */
const STAGGER = 35

/**
 * Chữ "cuộn": hover cụm chữ → từng chữ cái trượt lên, bản sao trượt từ dưới vào thế chỗ.
 * CSS thuần (group-hover + transition), không thư viện animation (R5). Tailwind v4 chỉ áp
 * group-hover trên thiết bị có hover; tắt khi prefers-reduced-motion.
 *
 * - Tách theo TỪ (mỗi từ là inline-block không ngắt) để vẫn xuống dòng đúng giữa các từ;
 *   nbsp được giữ trong từ → `nw()` / tên riêng vẫn dính nhau (R11).
 * - Vùng cắt của mỗi từ nới 0.16em dọc + 0.1em ngang (rồi bù bằng margin âm) để không cắt
 *   dấu tiếng Việt chồng (ễ, ỏ, ạ) và phần nghiêng của chữ italic.
 * - Trình đọc màn hình đọc nguyên câu qua bản sr-only; phần hiển thị aria-hidden.
 * - Ngoại lệ R14 (hover trên tiêu đề không bấm được) — chỉ dùng cho H1 Hero, theo yêu cầu dev 01/12/2026.
 */
export default function TextRoll({ segments, center = false }: { segments: RollSegment[]; center?: boolean }) {
  const plain = segments.map((s) => s.text).join(' ').replace(/\s+/g, ' ').trim()

  // Tách từ + đếm chữ cái toàn câu để tính độ trễ lan từ giữa ra
  const parsed = segments.map((s) => ({
    ...s,
    words: s.text.normalize('NFC').split(' ').filter(Boolean).map((w) => Array.from(w)),
  }))
  const total = parsed.reduce((n, s) => n + s.words.reduce((m, w) => m + w.length, 0), 0)
  let cursor = 0
  const delayOf = () => {
    const i = cursor++
    return `${Math.round(center ? STAGGER * Math.abs(i - (total - 1) / 2) : STAGGER * i)}ms`
  }

  const letterBase =
    'inline-block transition-transform duration-300 ease-in-out motion-reduce:transition-none'

  return (
    <span className="group/roll">
      <span className="sr-only">{plain}</span>
      <span aria-hidden>
        {parsed.map((seg, si) => {
          const Wrap = seg.italic ? 'em' : 'span'
          return (
            <Fragment key={si}>
              <Wrap className={seg.italic ? 'italic' : undefined}>
                {seg.words.map((letters, wi) => {
                  const delays = letters.map(delayOf)
                  return (
                    <Fragment key={wi}>
                      <span className="relative -mx-[0.1em] -my-[0.16em] inline-block overflow-hidden px-[0.1em] py-[0.16em] align-top whitespace-nowrap">
                        {/* Bản trên: trượt lên khi hover */}
                        <span className="block">
                          {letters.map((l, li) => (
                            <span
                              key={li}
                              className={`${letterBase} group-hover/roll:motion-safe:-translate-y-[1.45em]`}
                              style={{ transitionDelay: delays[li] }}
                            >
                              {l}
                            </span>
                          ))}
                        </span>
                        {/* Bản dưới: trượt từ dưới vào */}
                        <span className="absolute inset-0 px-[0.1em] py-[0.16em]">
                          {letters.map((l, li) => (
                            <span
                              key={li}
                              className={`${letterBase} translate-y-[1.45em] group-hover/roll:motion-safe:translate-y-0`}
                              style={{ transitionDelay: delays[li] }}
                            >
                              {l}
                            </span>
                          ))}
                        </span>
                      </span>
                      {wi < seg.words.length - 1 ? ' ' : null}
                    </Fragment>
                  )
                })}
              </Wrap>
              {si < parsed.length - 1 ? (
                seg.breakAfterLg ? (
                  <>
                    <span className="lg:hidden"> </span>
                    <br className="hidden lg:block" />
                  </>
                ) : (
                  ' '
                )
              ) : null}
            </Fragment>
          )
        })}
      </span>
    </span>
  )
}
