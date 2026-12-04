// 구글 드라이브 링크 → 사이트 내 재생용 주소 자동 변환
//
// 지원하는 입력 예시
//   https://drive.google.com/file/d/FILE_ID/view?usp=sharing
//   https://drive.google.com/file/d/FILE_ID/preview
//   https://drive.google.com/open?id=FILE_ID
//   https://drive.google.com/uc?id=FILE_ID&export=download
//   https://docs.google.com/file/d/FILE_ID/edit
//   FILE_ID (ID만 붙여넣은 경우)

const ID_PATTERN = /^[A-Za-z0-9_-]{20,}$/;

export function extractDriveId(input) {
  if (!input) return null;
  const raw = String(input).trim();

  if (ID_PATTERN.test(raw)) return raw;

  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (!/(^|\.)google\.com$/.test(url.hostname)) return null;

  const pathMatch = url.pathname.match(/\/(?:file\/)?d\/([A-Za-z0-9_-]{20,})/);
  if (pathMatch) return pathMatch[1];

  const qId = url.searchParams.get('id');
  if (qId && ID_PATTERN.test(qId)) return qId;

  return null;
}

export function drivePreviewUrl(fileId) {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview`;
}

export function driveViewUrl(fileId) {
  return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
}

// 사이트 자체 <video> 플레이어로 재생할 직접 주소 목록 (앞에서부터 시도)
// 드라이브 플레이어(iframe)는 재생 버튼·하단 바·어두운 막이 영상 위에 덮이고
// 바깥에서 숨길 방법이 없어서, 가능하면 휴대폰 기본 플레이어로 재생합니다.
//  1) Google API 키가 있으면 Drive API (큰 파일도 안정적, 구간 이동 지원)
//  2) 드라이브 직접 다운로드 주소 (키 없이 동작, 파일이 '링크가 있는 모든 사용자' 공개여야 함)
export function driveDirectUrls(fileId) {
  const id = encodeURIComponent(fileId);
  const key = String(window.__DRIVE__?.apiKey || '').trim();
  const urls = [];
  if (key && !key.startsWith('YOUR_')) {
    urls.push(`https://www.googleapis.com/drive/v3/files/${id}?alt=media&key=${encodeURIComponent(key)}`);
  }
  urls.push(`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`);
  return urls;
}
