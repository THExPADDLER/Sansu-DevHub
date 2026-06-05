import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/theme-context";

const START = { x: 60, y: 0 };
const BASE_END = { x: 60, y: 88 };
const LIMITS = { minX: 28, maxX: 92, minY: 76, maxY: 148 };
const BALL_RADIUS = 6;
const TOGGLE_THRESHOLD = 18;

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const ThemeToggle = () => {
  const { toggleTheme } = useTheme();
  const wrapRef = useRef(null);
  const ropeSvgRef = useRef(null);
  const ballRef = useRef(null);
  const dragRef = useRef({
    pulling: false,
    dragged: false,
    startX: 0,
    startY: 0,
    pullDistance: 0,
  });
  const [endPoint, setEndPointState] = useState(BASE_END);
  const [isReturning, setIsReturning] = useState(false);

  const setEndPoint = (nextX, nextY) => {
    const x = clamp(nextX, LIMITS.minX, LIMITS.maxX);
    const y = clamp(nextY, LIMITS.minY, LIMITS.maxY);
    const dx = x - BASE_END.x;
    const dy = y - BASE_END.y;
    dragRef.current.pullDistance = Math.hypot(dx, dy);
    setEndPointState({ x, y });
  };

  const releaseCord = () => {
    setIsReturning(true);
    window.setTimeout(() => {
      setEndPointState(BASE_END);
      dragRef.current.pullDistance = 0;
      window.setTimeout(() => setIsReturning(false), 280);
    }, 20);
  };

  const handleToggle = () => {
    toggleTheme();
    releaseCord();
  };

  const handlePointerDown = (event) => {
    dragRef.current = {
      pulling: true,
      dragged: false,
      startX: event.clientX,
      startY: event.clientY,
      pullDistance: dragRef.current.pullDistance,
    };
    ballRef.current?.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!dragRef.current.pulling) return;

    const deltaX = event.clientX - dragRef.current.startX;
    const deltaY = event.clientY - dragRef.current.startY;
    if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
      dragRef.current.dragged = true;
    }

    setEndPoint(BASE_END.x + deltaX, BASE_END.y + deltaY);
  };

  const handlePointerUp = (event) => {
    if (!dragRef.current.pulling) return;
    ballRef.current?.releasePointerCapture(event.pointerId);
    dragRef.current.pulling = false;

    if (dragRef.current.pullDistance >= TOGGLE_THRESHOLD) {
      handleToggle();
      return;
    }

    releaseCord();
  };

  const handlePointerCancel = () => {
    dragRef.current.pulling = false;
    releaseCord();
  };

  const handleClick = () => {
    if (dragRef.current.dragged) return;
    handleToggle();
  };

  useEffect(() => {
    const updateBallPosition = () => {
      const wrap = wrapRef.current;
      const ropeSvg = ropeSvgRef.current;
      const ball = ballRef.current;
      if (!wrap || !ropeSvg || !ball) return;

      const ropeRect = ropeSvg.getBoundingClientRect();
      const wrapRect = wrap.getBoundingClientRect();
      const ballX = ropeRect.left - wrapRect.left + (endPoint.x / 120) * ropeRect.width;
      const ballY = ropeRect.top - wrapRect.top + (endPoint.y / 150) * ropeRect.height;
      ball.style.transform = `translate(${ballX - BALL_RADIUS}px, ${ballY - BALL_RADIUS}px)`;
    };

    updateBallPosition();
    window.addEventListener("resize", updateBallPosition);
    return () => window.removeEventListener("resize", updateBallPosition);
  }, [endPoint]);

  const controlY = START.y + (endPoint.y - START.y) * 0.56 + Math.abs(endPoint.x - START.x) * 0.22;
  const ropePath = `M${START.x} ${START.y} Q ${(START.x + endPoint.x) / 2} ${controlY} ${endPoint.x} ${endPoint.y}`;

  return (
    <div ref={wrapRef} className="devhub-lamp-wrap" aria-label="Theme pull lamp">
      <svg className="devhub-lamp-svg" viewBox="0 0 180 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect className="devhub-lamp-cap" x="76" y="0" width="28" height="18" rx="6" />
        <rect className="devhub-lamp-neck" x="84" y="18" width="12" height="14" rx="3" />
        <path className="devhub-lamp-shade" d="M18 40C18 30 26 22 36 22H144C154 22 162 30 162 40L146 94H34L18 40Z" />
        <path className="devhub-lamp-rim" d="M34 94H146" />
        <path className="devhub-lamp-bridge" d="M66 94V106C66 113 72 118 79 118H101C108 118 114 113 114 106V94" />
        <circle className="devhub-lamp-bulb" cx="90" cy="106" r="12" />
      </svg>
      <svg ref={ropeSvgRef} className="devhub-lamp-rope-svg" viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path className={`devhub-lamp-rope ${isReturning ? "is-returning" : ""}`} d={ropePath} />
      </svg>
      <button
        ref={ballRef}
        className={`devhub-lamp-ball ${isReturning ? "is-returning" : ""}`}
        type="button"
        aria-label="Pull to toggle light and dark mode"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleClick}
      />
      <div className="devhub-lamp-halo" />
    </div>
  );
};
