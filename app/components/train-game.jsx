"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import Typography from "@mui/material/Typography";
import {
  CanvasWrap,
  ControlBtn,
  ControlsRow,
  GameCard,
  HelpHint,
  HudBar,
  HudLabel,
  HudStat,
  HudValue,
  LaneBtnGroup,
  Overlay,
  PrimaryPlayBtn,
} from "./styles/train-game.styles";

const BEST_SCORE_KEY = "rj_express_runner_best";
const CANVAS_W = 760;
const CANVAS_H = 300;
const LANE_COUNT = 3;
const LANE_Y = [70, 150, 230];
const TRAIN_X = 112;
const TRAIN_W = 92;
const TRAIN_H = 38;
const POOL_SIZE = 16; // Pre-allocated fixed pool -> zero per-frame allocations / zero GC spikes.
const STATIONS = ["NDLS", "GZB", "ALJN", "TDL", "CNB", "PRYJ", "DDU", "PNBE", "ASN", "HWH"];

const readSavedBest = () => {
  try {
    const saved = Number(window.localStorage.getItem(BEST_SCORE_KEY) || 0);
    return Number.isFinite(saved) && saved > 0 ? saved : 0;
  } catch {
    return 0;
  }
};
const noopSubscribe = () => () => {};

const createPool = () =>
  Array.from({ length: POOL_SIZE }, () => ({
    active: false,
    kind: "barrier", // "barrier" | "signal"
    lane: 0,
    x: 0,
  }));

export default function TrainGame() {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const poolRef = useRef(createPool());

  const stateRef = useRef({
    status: "idle", // "idle" | "playing" | "paused" | "gameover"
    lane: 1,
    trainY: LANE_Y[1],
    speed: 260,
    score: 0,
    distance: 0,
    spawnTimer: 0.7,
    sleeperOffset: 0,
    lastTime: 0,
    hudTick: 0,
  });

  const [status, setStatus] = useState("idle");
  const savedBest = useSyncExternalStore(noopSubscribe, readSavedBest, () => 0);
  const [hud, setHud] = useState({ score: 0, best: 0, speedKmh: 85, station: "NDLS" });
  const displayBest = Math.max(savedBest, hud.best);

  const drawScene = useCallback((ctx) => {
    const s = stateRef.current;

    // Night-sky railway corridor backdrop
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle track beds
    for (let i = 0; i < LANE_COUNT; i++) {
      const y = LANE_Y[i];
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(0, y - 24, CANVAS_W, 48);

      // Sleepers
      ctx.fillStyle = "#334155";
      const offset = s.sleeperOffset % 28;
      for (let x = -offset; x < CANVAS_W; x += 28) {
        ctx.fillRect(x, y - 16, 6, 32);
      }

      // Twin steel rails
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(0, y - 12, CANVAS_W, 2);
      ctx.fillRect(0, y + 10, CANVAS_W, 2);
    }

    // Draw pooled items (barriers & green signals)
    const pool = poolRef.current;
    for (let i = 0; i < POOL_SIZE; i++) {
      const item = pool[i];
      if (!item.active) continue;
      const iy = LANE_Y[item.lane];

      if (item.kind === "signal") {
        // Collectible golden-green ticket / green signal
        ctx.fillStyle = "#10b981";
        ctx.beginPath();
        ctx.arc(item.x, iy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#d1fae5";
        ctx.beginPath();
        ctx.arc(item.x, iy, 6, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Red railway maintenance barrier
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(item.x - 16, iy - 16, 32, 32);
        ctx.fillStyle = "#fef2f2";
        ctx.fillRect(item.x - 12, iy - 4, 24, 8);
      }
    }

    // Express Train (Vande Bharat inspired body)
    const ty = s.trainY - TRAIN_H / 2;
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath();
    ctx.roundRect(TRAIN_X - TRAIN_W / 2, ty, TRAIN_W, TRAIN_H, 10);
    ctx.fill();

    // Saffron & indigo stripe
    ctx.fillStyle = "#f97316";
    ctx.fillRect(TRAIN_X - TRAIN_W / 2 + 4, ty + 18, TRAIN_W - 12, 6);
    ctx.fillStyle = "#4338ca";
    ctx.fillRect(TRAIN_X - TRAIN_W / 2 + 4, ty + 24, TRAIN_W - 12, 5);

    // Windows & nose windshield
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(TRAIN_X - 30, ty + 6, 16, 9);
    ctx.fillRect(TRAIN_X - 8, ty + 6, 16, 9);
    ctx.fillRect(TRAIN_X + 16, ty + 6, 20, 10);

    // Warm headlight cone
    ctx.fillStyle = "rgba(253, 224, 71, 0.22)";
    ctx.beginPath();
    ctx.moveTo(TRAIN_X + TRAIN_W / 2, s.trainY - 6);
    ctx.lineTo(TRAIN_X + TRAIN_W / 2 + 72, s.trainY - 22);
    ctx.lineTo(TRAIN_X + TRAIN_W / 2 + 72, s.trainY + 22);
    ctx.lineTo(TRAIN_X + TRAIN_W / 2, s.trainY + 6);
    ctx.closePath();
    ctx.fill();
  }, []);

  const stopLoop = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  const startLoop = useCallback(() => {
    stopLoop();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const tick = (now) => {
      const s = stateRef.current;
      if (s.status !== "playing") {
        stopLoop();
        return;
      }

      const dt = s.lastTime ? Math.min((now - s.lastTime) / 1000, 0.05) : 0.016;
      s.lastTime = now;

      // Smooth lane interpolation
      const targetY = LANE_Y[s.lane];
      s.trainY += (targetY - s.trainY) * Math.min(1, dt * 16);

      // Advance track & speed
      s.speed = Math.min(540, s.speed + dt * 7);
      s.sleeperOffset += s.speed * dt;
      s.distance += s.speed * dt * 0.05;
      s.score += dt * 10;

      // Spawn into pre-allocated pool
      s.spawnTimer -= dt;
      if (s.spawnTimer <= 0) {
        const pool = poolRef.current;
        for (let i = 0; i < POOL_SIZE; i++) {
          if (!pool[i].active) {
            pool[i].active = true;
            pool[i].kind = Math.random() < 0.36 ? "signal" : "barrier";
            pool[i].lane = Math.floor(Math.random() * LANE_COUNT);
            pool[i].x = CANVAS_W + 30;
            break;
          }
        }
        s.spawnTimer = Math.max(0.42, 1.05 - (s.speed - 260) / 520);
      }

      // Move & collide
      const pool = poolRef.current;
      const trainLeft = TRAIN_X - TRAIN_W / 2 + 8;
      const trainRight = TRAIN_X + TRAIN_W / 2 - 8;

      for (let i = 0; i < POOL_SIZE; i++) {
        const item = pool[i];
        if (!item.active) continue;
        item.x -= s.speed * dt;

        if (item.x < -40) {
          item.active = false;
          continue;
        }

        const dy = Math.abs(LANE_Y[item.lane] - s.trainY);
        if (dy < 24 && item.x + 14 > trainLeft && item.x - 14 < trainRight) {
          if (item.kind === "signal") {
            item.active = false;
            s.score += 25;
          } else {
            // Game over
            s.status = "gameover";
            setStatus("gameover");
            const finalScore = Math.floor(s.score);
            setHud((prev) => {
              const best = Math.max(prev.best, finalScore);
              try {
                window.localStorage.setItem(BEST_SCORE_KEY, String(best));
              } catch {
                // Ignore storage errors.
              }
              return {
                score: finalScore,
                best,
                speedKmh: Math.round(s.speed * 0.33),
                station: STATIONS[Math.floor(s.distance / 35) % STATIONS.length],
              };
            });
            drawScene(ctx);
            stopLoop();
            return;
          }
        }
      }

      // Throttle React HUD updates to ~6 Hz so canvas stays 60fps with minimal React renders.
      s.hudTick += dt;
      if (s.hudTick >= 0.16) {
        s.hudTick = 0;
        const currentScore = Math.floor(s.score);
        setHud((prev) => ({
          score: currentScore,
          best: Math.max(prev.best, currentScore),
          speedKmh: Math.round(s.speed * 0.33),
          station: STATIONS[Math.floor(s.distance / 35) % STATIONS.length],
        }));
      }

      drawScene(ctx);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawScene, stopLoop]);

  const startGame = useCallback(() => {
    const pool = poolRef.current;
    for (let i = 0; i < POOL_SIZE; i++) pool[i].active = false;

    stateRef.current = {
      status: "playing",
      lane: 1,
      trainY: LANE_Y[1],
      speed: 260,
      score: 0,
      distance: 0,
      spawnTimer: 0.65,
      sleeperOffset: 0,
      lastTime: 0,
      hudTick: 0,
    };
    setStatus("playing");
    setHud((prev) => ({ ...prev, score: 0, speedKmh: 85, station: "NDLS" }));
    startLoop();
  }, [startLoop]);

  const togglePause = useCallback(() => {
    const s = stateRef.current;
    if (s.status === "playing") {
      s.status = "paused";
      stopLoop();
      setStatus("paused");
    } else if (s.status === "paused") {
      s.status = "playing";
      s.lastTime = 0;
      setStatus("playing");
      startLoop();
    }
  }, [startLoop, stopLoop]);

  const moveLane = useCallback((delta) => {
    const s = stateRef.current;
    if (s.status !== "playing") return;
    s.lane = Math.max(0, Math.min(LANE_COUNT - 1, s.lane + delta));
  }, []);

  // Setup crisp initial canvas render, keyboard controls, tab-visibility auto-pause, and full cleanup.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = CANVAS_W * dpr;
      canvas.height = CANVAS_H * dpr;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(dpr, dpr);
        drawScene(ctx);
      }
    }

    const onKeyDown = (event) => {
      const key = event?.key;
      if (key === "ArrowUp" || key === "w" || key === "W") {
        event.preventDefault();
        moveLane(-1);
      } else if (key === "ArrowDown" || key === "s" || key === "S") {
        event.preventDefault();
        moveLane(1);
      } else if (key === " " && stateRef.current.status !== "playing") {
        event.preventDefault();
        startGame();
      } else if (key === "p" || key === "P") {
        togglePause();
      }
    };

    const onVisibility = () => {
      if (document.hidden && stateRef.current.status === "playing") {
        stateRef.current.status = "paused";
        stopLoop();
        setStatus("paused");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopLoop();
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [drawScene, moveLane, startGame, stopLoop, togglePause]);

  const handleCanvasPointer = (event) => {
    if (stateRef.current.status !== "playing") return;
    const rect = canvasRef.current?.getBoundingClientRect?.();
    if (!rect?.height) return;
    const relY = (event?.clientY - rect.top) / rect.height;
    const targetLane = relY < 0.34 ? 0 : relY < 0.67 ? 1 : 2;
    stateRef.current.lane = targetLane;
  };

  return (
    <GameCard aria-label="Express Runner Indian Railways mini-game">
      <HudBar>
        <HudStat>
          <HudLabel>Score</HudLabel>
          <HudValue>{hud.score}</HudValue>
        </HudStat>
        <HudStat>
          <HudLabel>Best</HudLabel>
          <HudValue>{displayBest}</HudValue>
        </HudStat>
        <HudStat>
          <HudLabel>Speed</HudLabel>
          <HudValue>{hud.speedKmh} km/h</HudValue>
        </HudStat>
        <HudStat>
          <HudLabel>Passing</HudLabel>
          <HudValue>{hud.station}</HudValue>
        </HudStat>
      </HudBar>

      <CanvasWrap onPointerDown={handleCanvasPointer}>
        <canvas
          ref={canvasRef}
          style={{ display: "block", width: "100%", height: "auto" }}
          aria-label="Express Runner track canvas"
        />

        {status !== "playing" ? (
          <Overlay>
            <Typography variant="h6" fontWeight={800}>
              {status === "gameover"
                ? `Run ended at ${hud.station} — Score ${hud.score}`
                : status === "paused"
                  ? "Game Paused"
                  : "Express Runner"}
            </Typography>
            <Typography variant="body2" sx={{ maxWidth: 420, opacity: 0.9 }}>
              Switch tracks to collect green signals (+25) and dodge red maintenance blocks.
              Use Up/Down arrows, W/S, or tap any track directly.
            </Typography>
            <PrimaryPlayBtn
              type="button"
              onClick={status === "paused" ? togglePause : startGame}
            >
              {status === "gameover" ? (
                <ReplayRoundedIcon fontSize="small" />
              ) : (
                <PlayArrowRoundedIcon fontSize="small" />
              )}
              <span>
                {status === "gameover"
                  ? "Play again"
                  : status === "paused"
                    ? "Resume"
                    : "Start express"}
              </span>
            </PrimaryPlayBtn>
          </Overlay>
        ) : null}
      </CanvasWrap>

      <ControlsRow>
        <LaneBtnGroup>
          <ControlBtn type="button" onClick={() => moveLane(-1)} aria-label="Move train up one track">
            <ArrowUpwardRoundedIcon fontSize="small" />
            <span>Track Up</span>
          </ControlBtn>
          <ControlBtn type="button" onClick={() => moveLane(1)} aria-label="Move train down one track">
            <ArrowDownwardRoundedIcon fontSize="small" />
            <span>Track Down</span>
          </ControlBtn>
          {status === "playing" || status === "paused" ? (
            <ControlBtn type="button" onClick={togglePause}>
              {status === "paused" ? (
                <PlayArrowRoundedIcon fontSize="small" />
              ) : (
                <PauseRoundedIcon fontSize="small" />
              )}
              <span>{status === "paused" ? "Resume" : "Pause"}</span>
            </ControlBtn>
          ) : null}
        </LaneBtnGroup>

        <HelpHint>
          Ultra-lightweight canvas · Auto-pauses when you switch tabs
        </HelpHint>
      </ControlsRow>
    </GameCard>
  );
}
