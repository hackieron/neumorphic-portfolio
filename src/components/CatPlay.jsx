import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import RobotCat from "./RobotCat";
import { sfx } from "../lib/sound";

// The pointer is a feather on a cat-toy wand, and a robot cat at the bottom
// of the screen chases it: it runs under the feather, crouches, and leaps
// with a paw out whenever the feather is within reach. One animation loop
// drives both, writing styles directly so nothing re-renders per frame.

const CAT_W = 140;
const GRAVITY = 2600; // px/s²
const MAX_JUMP = 300; // highest the cat's feet leave the floor
const PAW_REACH = 80; // paw tip above the feet when stretched up
const RUN_SPEED = 520; // px/s
const BORED_AFTER = 4000; // ms without pointer movement

// Where the feather (the click point) sits inside the wand SVG.
const HOT_X = 44;
const HOT_Y = 118;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function FeatherWand({ wandRef, stringRef, featherRef }) {
  return (
    <div className="wand" ref={wandRef} aria-hidden="true">
      <svg width="170" height="160" viewBox="0 0 170 160" overflow="visible">
        <line x1="104" y1="44" x2="166" y2="-6" stroke="#8a6a4f" strokeWidth="5" strokeLinecap="round" />
        <line x1="150" y1="7" x2="166" y2="-6" stroke="#0f7f6c" strokeWidth="7" strokeLinecap="round" />
        <circle cx="104" cy="44" r="3.5" fill="#6b5240" />
        <path ref={stringRef} d="M104 44 Q74 84 44 96" stroke="#5e706b" strokeWidth="1.6" fill="none" />
        <g ref={featherRef} className="wand-feather" style={{ transformOrigin: "44px 96px" }}>
          <path d="M44 96 L44 142" stroke="#c9a46b" strokeWidth="2" strokeLinecap="round" />
          <path d="M44 100 C30 108 30 128 44 140 C58 128 58 108 44 100 Z" fill="#f2a93b" />
          <path d="M44 104 C36 112 36 126 44 134" stroke="#fff3dc" strokeWidth="1.4" fill="none" opacity="0.8" />
          <path d="M44 112 C49 118 50 126 44 132" stroke="#e0861b" strokeWidth="1.2" fill="none" opacity="0.7" />
          <path d="M38 126 l-6 4 M50 126 l6 4 M39 118 l-6 2 M49 118 l6 2" stroke="#f2a93b" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function CatPlay() {
  const reduceMotion = useReducedMotion();
  const [pose, setPose] = useState("sit");
  const [hasMouse] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches
  );

  const catRef = useRef(null);
  const flipRef = useRef(null);
  const wandRef = useRef(null);
  const stringRef = useRef(null);
  const featherRef = useRef(null);

  useEffect(() => {
    const cat = catRef.current;
    const flip = flipRef.current;
    const wand = wandRef.current;
    const root = document.documentElement;
    if (!cat || !flip) return;

    if (hasMouse) root.classList.add("wand-cursor");

    const pointer = { x: null, y: null, vx: 0, lastMove: 0, over: "none" };
    const s = {
      x: reduceMotion ? window.innerWidth - 110 : window.innerWidth * 0.75,
      y: 0,
      vx: 0,
      vy: 0,
      facing: -1,
      mode: "sit",
      crouch: 0,
      cooldown: 0.6,
      caught: false,
      happy: 0,
      hopTimer: 2,
      sway: 0,
      kick: 0,
    };
    let currentPose = "sit";
    let frame = 0;
    let last = performance.now();

    const onMove = (e) => {
      const now = performance.now();
      if (pointer.x !== null) {
        const dt = Math.max(1, now - pointer.lastMove) / 1000;
        pointer.vx = pointer.vx * 0.7 + ((e.clientX - pointer.x) / dt) * 0.3;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastMove = now;
      if (e.pointerType !== "mouse" || !wand) return;
      const el = e.target instanceof Element ? e.target : null;
      pointer.over = el?.closest("input, textarea")
        ? "text"
        : el?.closest("a, button, [role=switch]")
          ? "link"
          : "none";
      wand.dataset.over = pointer.over;
      wand.dataset.visible = "true";
    };
    const onLeave = (e) => {
      if (e.relatedTarget) return;
      pointer.x = null;
      if (wand) wand.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.addEventListener("pointerout", onLeave);

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const floor = window.innerHeight;
      const has = pointer.x !== null && pointer.y !== null;
      const bored = !has || now - pointer.lastMove > BORED_AFTER;
      let mode = s.mode;

      if (!reduceMotion) {
        if (s.y > 0 || s.vy > 0) {
          // In the air.
          s.vy -= GRAVITY * dt;
          s.y += s.vy * dt;
          s.x += s.vx * dt;
          mode = "jump";
          if (has && !s.caught) {
            const pawX = s.x + s.facing * 30;
            const pawY = floor - s.y - PAW_REACH;
            if (Math.hypot(pointer.x - pawX, pointer.y - pawY) < 38) {
              s.caught = true;
              s.happy = 0.7;
              s.kick = 70 * s.facing;
              sfx("plop", { pitch: 0.9 + Math.random() * 0.3 });
            }
          }
          if (s.y <= 0) {
            s.y = 0;
            s.vy = 0;
            s.vx = 0;
            s.cooldown = 0.35 + Math.random() * 0.3;
            mode = "sit";
          }
        } else if (s.crouch > 0) {
          // Winding up for a leap.
          s.crouch -= dt;
          mode = "crouch";
          if (s.crouch <= 0 && has) {
            const height = floor - pointer.y;
            const target = clamp(height - PAW_REACH + 10, 40, MAX_JUMP);
            s.vy = Math.sqrt(2 * GRAVITY * target);
            const flight = (2 * s.vy) / GRAVITY;
            s.vx = clamp((pointer.x - s.x) / flight, -260, 260);
            s.caught = false;
          }
        } else {
          // On the floor.
          s.cooldown -= dt;
          s.hopTimer -= dt;
          if (has && !bored) {
            const dx = pointer.x - s.x;
            const height = floor - pointer.y;
            if (Math.abs(dx) > 8) s.facing = dx > 0 ? 1 : -1;
            const inReach = height < MAX_JUMP + PAW_REACH + 40;
            if (Math.abs(dx) > 70) {
              const speed = Math.min(Math.abs(dx) * 4, RUN_SPEED);
              s.x += Math.sign(dx) * speed * dt;
              mode = "run";
            } else if (inReach && s.cooldown <= 0) {
              s.crouch = 0.14;
              mode = "crouch";
            } else if (!inReach && s.hopTimer <= 0 && s.cooldown <= 0) {
              // Too high: a hopeful little hop now and then.
              s.vy = Math.sqrt(2 * GRAVITY * 50);
              s.caught = true;
              s.hopTimer = 2 + Math.random() * 1.5;
              mode = "jump";
            } else {
              mode = "sit";
            }
          } else {
            mode = "sit";
          }
        }
        s.x = clamp(s.x, CAT_W / 2, window.innerWidth - CAT_W / 2);
      } else if (has) {
        s.facing = pointer.x > s.x ? 1 : -1;
      }

      if (s.happy > 0) s.happy -= dt;
      s.mode = mode === "jump" || mode === "crouch" || mode === "run" ? mode : "sit";
      const nextPose = s.happy > 0 ? `${s.mode} happy` : s.mode;
      if (nextPose !== currentPose) {
        currentPose = nextPose;
        setPose(nextPose);
      }

      // Cat placement, facing, gaze and paw reach.
      cat.style.transform = `translate3d(${s.x - CAT_W / 2}px, ${-s.y}px, 0)`;
      flip.style.transform = `scaleX(${s.facing})`;
      if (has) {
        const headX = s.x + s.facing * 45;
        const headY = floor - s.y - 68;
        const lx = pointer.x - headX;
        const ly = pointer.y - headY;
        const len = Math.hypot(lx, ly) || 1;
        cat.style.setProperty("--look-x", `${((lx / len) * 2.6 * s.facing).toFixed(2)}px`);
        cat.style.setProperty("--look-y", `${((ly / len) * 2.6).toFixed(2)}px`);
        const shoulderX = s.x + s.facing * 23;
        const shoulderY = floor - s.y - 42;
        const vx = (pointer.x - shoulderX) * s.facing;
        const vy = pointer.y - shoulderY;
        const reach = clamp((Math.atan2(-vx, vy) * 180) / Math.PI, -175, -60);
        cat.style.setProperty("--reach", `${reach.toFixed(1)}deg`);
      }

      // The wand follows the pointer; the feather swings with movement.
      if (wand && hasMouse && pointer.x !== null) {
        wand.style.transform = `translate3d(${pointer.x - HOT_X}px, ${pointer.y - HOT_Y}px, 0)`;
        if (!reduceMotion) {
          pointer.vx *= 0.9;
          s.kick *= 0.9;
          const target = clamp(-pointer.vx * 0.03, -40, 40) + s.kick;
          s.sway += (target - s.sway) * 0.2;
          featherRef.current?.setAttribute("transform", `rotate(${s.sway.toFixed(1)} 44 96)`);
          const cx = 74 - clamp(pointer.vx * 0.02, -30, 30);
          stringRef.current?.setAttribute("d", `M104 44 Q${cx.toFixed(1)} 84 44 96`);
        }
      }

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.removeEventListener("pointerout", onLeave);
      root.classList.remove("wand-cursor");
    };
  }, [reduceMotion, hasMouse]);

  return (
    <>
      <div className="cat-stage" ref={catRef} aria-hidden="true">
        <div className="cat-flip" ref={flipRef}>
          <RobotCat pose={pose} />
        </div>
      </div>
      {hasMouse && (
        <FeatherWand wandRef={wandRef} stringRef={stringRef} featherRef={featherRef} />
      )}
    </>
  );
}

export default CatPlay;
