import { useState, useEffect, useRef } from "react";
import "./App.css";
import HamburgerMenu from "./components/HamburgerMenu";

function App() {
  const [items, setItems] = useState([1, 2, 3, 4, 5, 6, 7, 8]);

  const canvasRef = useRef(null);

  const rotationRef = useRef(0);
  const velocityRef = useRef(0);
  const spinningRef = useRef(false);
  const stoppingRef = useRef(false);
  const animationIdRef = useRef(null);
  const animateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centerX = 150;
    const centerY = 150;
    const radius = 100;
    const slices = items.length;

    // ===== 描画 =====
    const drawRoulette = (rotation) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.save();
      ctx.translate(centerX, centerY);

      const sliceAngle = (Math.PI * 2) / slices;
      const startAngle = -Math.PI / 2; // 真上

      for (let i = 0; i < slices; i++) {
        const angle = startAngle + sliceAngle * i + rotation;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, angle, angle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = "#FFD966";
        ctx.fill();
        ctx.stroke();

        // 文字
        const textAngle = angle + sliceAngle / 2;
        ctx.save();
        ctx.rotate(textAngle);
        ctx.font = "16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = "black";
        ctx.fillText(items[i], radius * 0.65, 0);
        ctx.restore();
      }

      ctx.restore();

      // ▲ マーカー（固定・真上）
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.beginPath();
      ctx.moveTo(0, -radius - 10);
      ctx.lineTo(-10, -radius - 30);
      ctx.lineTo(10, -radius - 30);
      ctx.closePath();
      ctx.fillStyle = "red";
      ctx.fill();
      ctx.restore();
    };

    // ===== 当たり判定（真上）=====
    const detectResult = () => {
      const sliceAngle = (Math.PI * 2) / items.length;
      const startAngle = -Math.PI / 2; // 描画と同じ
      const markerAngle = -Math.PI / 2; // ▲ 真上（固定）

      // rotation を 0〜2π に正規化
      const rotation =
        (rotationRef.current % (Math.PI * 2) + Math.PI * 2) %
        (Math.PI * 2);

      /*
        マーカー角度が
        「どのスライスの範囲に入っているか」
        をそのまま計算する
      */
      const relative =
        (markerAngle - startAngle - rotation + Math.PI * 2) %
        (Math.PI * 2);

      const index =
        Math.floor(relative / sliceAngle) % items.length;

      alert(`当たりは ${items[index]} です！`);
    };



    // ===== アニメーション =====
    animateRef.current = () => {
      if (!spinningRef.current) return;

      rotationRef.current += velocityRef.current;

      if (stoppingRef.current) {
        velocityRef.current *= 0.97;

        if (velocityRef.current < 0.002) {
          spinningRef.current = false;
          stoppingRef.current = false;
          velocityRef.current = 0;

          drawRoulette(rotationRef.current);
          detectResult();
          return;
        }
      }

      drawRoulette(rotationRef.current);
      animationIdRef.current = requestAnimationFrame(animateRef.current);
    };

    drawRoulette(0);

    return () => {
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [items]);

  // ===== ボタン =====
  const startRoulette = () => {
    if (spinningRef.current) return;

    spinningRef.current = true;
    stoppingRef.current = false;
    velocityRef.current = 0.25;

    animationIdRef.current = requestAnimationFrame(animateRef.current);
  };

  const stopRoulette = () => {
    if (!spinningRef.current) return;

    setTimeout(() => {
      stoppingRef.current = true;
    }, 1000);
  };

  return (
    <>
      <h1>ドキドキ！<br />お年玉獲得ルーレット</h1>
      <canvas ref={canvasRef} width={300} height={300} />
      <br />
      <div id="buttons">
        <button onClick={startRoulette}>スタート</button>
        <button onClick={stopRoulette}>ストップ</button>
      </div>
      <HamburgerMenu items={items} setItems={setItems} />
    </>
  );
}

export default App;
