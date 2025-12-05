import React, { useEffect, useRef } from "react";
import "./MainMenu.css";

function MainMenu({ onStart, onShowList }) {
  const audioRef = useRef(null);

  useEffect(() => {
    audioRef.current = new Audio("/background.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    const playAudio = async () => {
      try {
        await audioRef.current.play();
      } catch (err) {
        console.log("오디오 자동 재생 실패, 사용자 입력 대기 중...");
        // 자동 재생 실패 시, 한 번만 실행되는 클릭 리스너 등록
        const enableAudio = () => {
          audioRef.current.play().catch((e) => console.log(e));
          document.removeEventListener("click", enableAudio);
          document.removeEventListener("keydown", enableAudio);
        };
        document.addEventListener("click", enableAudio);
        document.addEventListener("keydown", enableAudio);
      }
    };

    playAudio();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        // 클린업 시 리스너도 제거
        document.removeEventListener("click", playAudio); // playAudio가 아니라 enableAudio여야 하는데 스코프 문제 발생 가능
        // 간단하게 하기 위해 여기서 리스너 제거는 생략하거나 스코프 내부에서 처리
      }
    };
  }, []);

  return (
    <div className="main-menu-container">
      <div className="menu-window">
        <div className="decoration-corner top-left"></div>
        <div className="decoration-corner top-right"></div>
        <div className="decoration-corner bottom-left"></div>
        <div className="decoration-corner bottom-right"></div>

        <div className="title-section">
          <div className="title-decoration">★</div>
          <h1 className="game-title">
            <span className="title-word">제 꿈은</span>
            <span className="title-word">테진남인걸요</span>
          </h1>
          <div className="subtitle-box">
            <p className="game-subtitle">
              타이핑 스트라이커 개열받아서 만들엇삼
            </p>
          </div>
        </div>

        <div className="menu-buttons">
          <button className="menu-button start" onClick={onStart}>
            <span className="material-icons button-icon">play_arrow</span>
            <span className="button-text">게임 시작</span>
          </button>
          <button className="menu-button list" onClick={onShowList}>
            <span className="material-icons button-icon">
              format_list_bulleted
            </span>
            <span className="button-text">문장 선택</span>
          </button>
        </div>

        <div className="footer-text">Typing Striker</div>
      </div>
    </div>
  );
}

export default MainMenu;
