# Google Maps Marker Project

@googlemaps/markerwithlabels 사용하여 Google Maps에 커스텀 마커와 라벨을 표시합니다.

## 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

## Google Maps API 설정

### API 키 받기

1. [Google Cloud Console](https://console.cloud.google.com/)에 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. "APIs & Services" > "Credentials"로 이동
4. "CREATE CREDENTIALS" > "API key" 선택
5. Maps JavaScript API 활성화

### API 키 설정

`index.html` 파일의 부트스트랩 스크립트에서 API 키를 설정합니다:

```html
<script>
  (g=>{...})({
    key: "YOUR_API_KEY_HERE",  // 여기에 API 키 입력
    v: "weekly",
  });
</script>
```

## 프로젝트 구조

```
google-maps-marker-project/
├── public/
│   └── marker-icon.svg          # 커스텀 마커 SVG 아이콘
├── src/
│   ├── data/
│   │   └── markers.ts           # 마커 데이터 정의
│   ├── main.ts                  # 메인 애플리케이션 로직
│   └── style.css                # 스타일시트
├── index.html                   # HTML 엔트리 포인트
├── package.json                 # 프로젝트 메타데이터
├── tsconfig.json                # TypeScript 설정
└── README.md                    # 프로젝트 문서
```

## 마커 데이터 커스터마이징

마커 데이터는 `src/data/markers.ts` 파일에서 수정할 수 있습니다:

```typescript
export interface MarkerData {
  index: number;
  tidId: string;
  lat: number;
  lng: number;
}

export const markers: MarkerData[] = [
  { index: 0, tidId: "252731364", lat: 36.757218, lng: 126.842438 },
  // 더 많은 마커 추가...
];
```

## 라벨 스타일 커스터마이징

라벨 스타일은 `src/style.css` 파일의 `.marker-label` 클래스에서 수정할 수 있습니다:

```css
.marker-label {
  background-color: white;
  border: 2px solid #4285f4;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 12px;
  font-weight: 600;
  color: #333;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  white-space: nowrap;
}
```

## 라벨 위치 조정

라벨의 위치는 `src/main.ts` 파일의 `labelAnchor` 속성으로 조정할 수 있습니다:

```typescript
labelAnchor: new Point(-45, 10),  // X, Y 좌표
```

- **X 값**: 음수면 왼쪽, 양수면 오른쪽
- **Y 값**: 음수면 위쪽, 양수면 아래쪽

## Google Maps 동적 라이브러리 로딩

이 프로젝트는 Google Maps JavaScript API의 최신 동적 라이브러리 로딩 방식을 사용합니다:

```typescript
// 필요한 라이브러리만 동적으로 로드
const { Map } = (await google.maps.importLibrary('maps')) as google.maps.MapsLibrary
const { Point } = (await google.maps.importLibrary('core')) as google.maps.CoreLibrary
```

## 참고 문서

- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [동적 라이브러리 로딩](https://developers.google.com/maps/documentation/javascript/load-maps-js-api)
- [TypeScript 사용](https://developers.google.com/maps/documentation/javascript/using-typescript)
- [@googlemaps/markerwithlabel](https://github.com/googlemaps/js-markerwithlabel)
