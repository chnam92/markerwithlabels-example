// 스타일시트 및 필요한 라이브러리 임포트
import './style.css'
import { MarkerWithLabel } from '@googlemaps/markerwithlabel'
import { markers } from './data/markers'

// HTML 구조 설정
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Google Maps Markers with Labels</h1>
    <div id="map"></div>
  </div>
`

// 전역 지도 변수
let map: google.maps.Map

/**
 * 지도 초기화 함수
 * - Google Maps API 라이브러리를 동적으로 로드
 * - 마커들의 중심점을 계산하여 지도 중심 설정
 * - 각 마커를 생성하고 라벨과 클릭 이벤트 추가
 */
async function initMap(): Promise<void> {
  // Google Maps API 라이브러리 동적 로딩
  const { Map } = (await google.maps.importLibrary('maps')) as google.maps.MapsLibrary
  const { Point } = (await google.maps.importLibrary('core')) as google.maps.CoreLibrary

  // 모든 마커의 중심점 계산 (평균값)
  const centerLat = markers.reduce((sum, m) => sum + m.lat, 0) / markers.length
  const centerLng = markers.reduce((sum, m) => sum + m.lng, 0) / markers.length

  // 지도 생성
  map = new Map(document.getElementById('map') as HTMLElement, {
    center: { lat: centerLat, lng: centerLng },
    zoom: 8,
  })

  // 각 마커 데이터에 대해 마커와 라벨 생성
  markers.forEach((markerData) => {
    const marker = new MarkerWithLabel({
      position: { lat: markerData.lat, lng: markerData.lng }, // 마커 위치
      map, // 표시할 지도
      title: `TID: ${markerData.tidId}`, // 마커 호버 시 표시될 제목
      icon: {
        url: '/marker-icon.svg', // 커스텀 SVG 아이콘 경로
        scaledSize: new google.maps.Size(40, 55), // 아이콘 크기
        anchor: new Point(20, 55), // 아이콘의 앵커 포인트 (하단 중앙)
      },
      labelContent: markerData.tidId, // 라벨에 표시될 텍스트
      labelAnchor: new Point(-45, 10), // 라벨 위치 (마커 기준)
      labelClass: 'marker-label', // 라벨 CSS 클래스
    })

    // 마커 클릭 이벤트 리스너 추가
    marker.addListener('click', () => {
      alert(`Index: ${markerData.index}\nTID: ${markerData.tidId}\nLat: ${markerData.lat}\nLng: ${markerData.lng}`)
    })
  })
}

// 지도 초기화 실행 및 에러 핸들링
initMap().catch((error: Error) => {
  console.error('Error initializing map:', error)
  const mapElement = document.getElementById('map')
  if (mapElement) {
    mapElement.innerHTML =
      '<p style="color: red; padding: 20px;">Error loading map. Please check your API key.</p>'
  }
})