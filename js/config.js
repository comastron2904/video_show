// =========================================================
// Supabase 접속 정보 — 여기만 수정하세요
// =========================================================
// Supabase 대시보드 > Project Settings > API Keys 에서 복사합니다.
//
//  url     : Project URL (https://xxxx.supabase.co)
//  anonKey : Publishable key (sb_publishable_...)  또는
//            Legacy API Keys 탭의 anon public 키 (eyJ... 로 시작)
//
// ⚠️ 이 키는 누구나 볼 수 있는 공개용 키라 코드에 넣어도 괜찮습니다.
//    (실제 권한은 Supabase 보안 정책(RLS)이 막습니다)
// ⚠️ secret 키(sb_secret_...) 나 service_role 키는 절대 넣지 마세요.
//    브라우저에서는 동작하지도 않고(401 오류), 노출되면 위험합니다.

window.__SUPABASE__ = {
  url: 'https://oztnwiksjbywfibeupwq.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im96dG53aWtzamJ5d2ZpYmV1cHdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTA3MDYsImV4cCI6MjExMTEyNjcwNn0.yQH53IEtZnCfKjEr05WUt1ZgAFFIU6I7yxKXHWhG15c',
};

// (선택) Google API 키 — 휴대폰에서 영상을 사이트 자체 플레이어로 더 안정적으로 재생할 때 사용
// Google Cloud Console > API 및 서비스 > 'Google Drive API' 사용 설정 > 사용자 인증 정보 > API 키
// 키 제한: 'HTTP 리퍼러'에 사이트 주소, 'API 제한'에 Google Drive API 만 허용하세요.
// 비워 두어도 동작합니다. (드라이브 직접 주소로 재생을 시도하고, 안 되면 드라이브 플레이어로 전환)
window.__DRIVE__ = {
  apiKey: 'AIzaSyB0N2HGIEgYC1gi5zaTibjnsF6fmgu7rog',
};
