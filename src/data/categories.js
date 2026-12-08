// 작업 분류 — works.js의 category 값과 이름을 연결합니다.
// label: 아카이브 필터 이름 / short: 썸네일·작업 보기 창의 분류 표시
export const categories = [
  { key: 'detail', label: '상세페이지', short: '상세페이지' },
  { key: 'sns', label: 'SNS · 배너', short: 'SNS' },
  { key: 'editorial', label: '편집 · 패키지', short: '편집' },
]

export const categoryLabel = (key) => categories.find((c) => c.key === key)?.label ?? ''

// 예) '상세페이지 · 건강식품', '편집 · 패키지', 'SNS · 카드뉴스'
export const workMeta = (work) =>
  [categories.find((c) => c.key === work.category)?.short, work.sector].filter(Boolean).join(' · ')
