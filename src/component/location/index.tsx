import { Map } from "./map"
import { useState } from "react"
import CarIcon from "../../icons/car-icon.svg?react"
import BusIcon from "../../icons/bus-icon.svg?react"
import { LazyDiv } from "../lazyDiv"
import { LOCATION, LOCATION_ADDRESS, LOCATION_PHONE } from "../../const"

/**
 * 오시는 길 정보를 표시하는 컴포넌트입니다.
 * 지도와 대중교통, 자가용 이용 방법을 안내합니다.
 *
 * @returns {JSX.Element} 오시는 길 섹션
 */
export const Location = () => {
  const [addressCopied, setAddressCopied] = useState(false)
  return (
    <>
      {/* 지도 및 주소 섹션 */}
      <LazyDiv className="card location">
        <h2 className="english">Location</h2>
        <div className="addr">
          {LOCATION}
          <div className="detail">{LOCATION_ADDRESS}</div>
          <button
            className="copy-address"
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(LOCATION_ADDRESS)
                setAddressCopied(true)
                window.setTimeout(() => setAddressCopied(false), 1800)
              } catch {
                setAddressCopied(false)
              }
            }}
          >
            {addressCopied ? "주소를 복사했어요" : "주소 복사"}
          </button>
          <div className="detail">
            <a href={`tel:${LOCATION_PHONE}`}>예식장 문의 {LOCATION_PHONE}</a>
          </div>
        </div>
        <Map />
      </LazyDiv>

      {/* 대중교통 및 자가용 안내 섹션 */}
      <LazyDiv className="card location">
        {/* 대중교통 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <BusIcon className="transportation-icon" />
          </div>
          <div className="heading">대중교통</div>
          <div />
          <div className="content">
            * 지하철 이용시
            <br />
            지하철 2호선 <b>낙성대역 4번 출구</b>에서 마을버스 정류장으로 이동해
            <br />
            마을버스 <b>관악 02-1번</b>을 타고 <b>제2공학관 종점</b>에서 내려 주세요.
          </div>
          <div />
          <div className="content">
            * 버스 이용 시
            <br />
            <b>서울대입구역 3번 출구</b>에서 5511번 또는 5513번을 타고
            <br />
            <b>제2공학관 종점</b>에서 내려 주세요.
          </div>
        </div>

        {/* 자가용 안내 */}
        <div className="location-info">
          <div className="transportation-icon-wrapper">
            <CarIcon className="transportation-icon" />
          </div>
          <div className="heading">자가용</div>
          <div />
          <div className="content">
            네이버 지도, 카카오 네비, 티맵 등 이용
            <br />
            <b>이라운지 서울대점</b> 검색
            <br />
            주차 가능 여부와 요금은 예식장에 문의해 주세요.
            <br />
            <a href={`tel:${LOCATION_PHONE}`}>예식장 문의 {LOCATION_PHONE}</a>
          </div>
          <div />
          <div className="content">
            <b>
              서울대학교 캠퍼스 안에 있는 310동 엔지니어하우스입니다. 내비게이션 목적지를 확인해 주세요.
            </b>
          </div>
        </div>
      </LazyDiv>
    </>
  )
}
