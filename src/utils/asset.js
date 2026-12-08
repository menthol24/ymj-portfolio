// public/works/<slug>/<file> 경로를 배포 위치에 맞는 주소로 바꿔줍니다.
const BASE = import.meta.env.BASE_URL

export const workAsset = (work, file) => `${BASE}works/${work.slug}/${file}`

export const publicAsset = (file) => `${BASE}${file}`
