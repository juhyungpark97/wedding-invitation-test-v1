import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezone from "dayjs/plugin/timezone"
import "dayjs/locale/ko"

// dayjs 설정: UTC 및 타임존 플러그인 확장, 한국어 로캘 설정
dayjs.extend(utc)
dayjs.extend(timezone)
dayjs.locale("ko")

export { dayjs }

/**
 * 예식 일시 설정
 * Asia/Seoul 타임존 기준으로 설정합니다.
 */
export const WEDDING_DATE = dayjs.tz("2027-04-18 11:00", "Asia/Seoul")
export const WEDDING_END_DATE = dayjs.tz("2027-04-18 13:00", "Asia/Seoul")

/**
 * 예식 일시 포맷
 * 분이 0이면 분을 생략하고, 그 외에는 표시합니다.
 * 예: 2027년 4월 18일 일요일 오전 11시
 */
export const WEDDING_DATE_FORMAT = `YYYY년 MMMM D일 dddd A h시${WEDDING_DATE.minute() === 0 ? "" : " m분"}`

/**
 * 예식 당월 휴무일 (달력 표시용)
 * 예: 8월 15일 광복절
 */
export const HOLIDAYS = [15]

/**
 * 예식 장소 명칭
 */
export const LOCATION = "이라운지웨딩홀 서울대점"

/**
 * 예식 장소 상세 주소
 */
export const LOCATION_ADDRESS = "서울특별시 관악구 관악로 1, 서울대학교 엔지니어하우스 310동"
export const LOCATION_PHONE = "02-875-7761"

/**
 * 카카오톡 공유 시 사용할 위치 정보 주소
 * 필요에 따라 LOCATION과 다르게 설정할 수 있습니다.
 */
export const SHARE_ADDRESS = LOCATION_ADDRESS

/**
 * 카카오톡 공유 시 표시될 위치 제목
 */
export const SHARE_ADDRESS_TITLE = LOCATION

/**
 * 지도 서비스(네이버, 카카오)에 사용할 좌표 [경도, 위도]
 */
export const WEDDING_HALL_POSITION = [126.9509466, 37.4485278]

/**
 * 네이버 지도 장소 ID (NMAP_PLACE_ID)
 * 네이버 지도에서 장소 검색 후 URL의 숫자 부분을 입력합니다.
 */
export const NMAP_PLACE_ID = 1807172929

// 신부 정보 설정
export const BRIDE_FULLNAME = "김수영"
export const BRIDE_FIRSTNAME = "수영"
export const BRIDE_TITLE = "장녀"
export const BRIDE_FATHER = "정상원"
export const BRIDE_MOTHER = "박윤정"

/**
 * 신부측 연락처 및 계좌 정보
 */
export const BRIDE_INFO = [
  {
    relation: "신부",
    name: BRIDE_FULLNAME,
    phone: "",
    account: "",
  },
  {
    relation: "신부 아버지",
    name: BRIDE_FATHER,
    phone: "",
    account: "",
  },
  {
    relation: "신부 어머니",
    name: BRIDE_MOTHER,
    phone: "",
    account: "",
  },
]

// 신랑 정보 설정
export const GROOM_FULLNAME = "박주형"
export const GROOM_FIRSTNAME = "주형"
export const GROOM_TITLE = "차남"
export const GROOM_FATHER = "남현태"
export const GROOM_MOTHER = "김현영"

/**
 * 신랑측 연락처 및 계좌 정보
 */
export const GROOM_INFO = [
  {
    relation: "신랑",
    name: GROOM_FULLNAME,
    phone: "",
    account: "",
  },
  {
    relation: "신랑 아버지",
    name: GROOM_FATHER,
    phone: "",
    account: "",
  },
  {
    relation: "신랑 어머니",
    name: GROOM_MOTHER,
    phone: "",
    account: "",
  },
]
