import { useEffect, useRef, useState } from "react";
import { animate, motion, AnimatePresence, useMotionValue, useReducedMotion } from "framer-motion";
import Robot from "./Robot";
import { sfx } from "../lib/sound";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function Walker({ bot, index, count, trayWidth, reduceMotion }) {
  const [facing, setFacing] = useState(1);
  const [walking, setWalking] = useState(false);
  const [talking, setTalking] = useState(false);
  const [jumps, setJumps] = useState(0);
  const robotWidth = trayWidth < 440 ? 78 : 120;
  const range = Math.max(0, trayWidth - robotWidth);
  const home = (range * (index + 0.5)) / count;
  // Each robot favours its own side of the tray but can stroll past its
  // neighbours, which keeps the scene lively without them all bunching up.
  const lane = range / count;
  const laneMin = Math.max(0, lane * (index - 0.5));
  const laneMax = Math.min(range, lane * (index + 1.5));
  const x = useMotionValue(home);

  // Keep the robot inside the tray when it resizes.
  useEffect(() => {
    x.set(home);
  }, [home, x]);

  // Patrol: walk to a random spot, pause, repeat. Stops while talking.
  useEffect(() => {
    if (!range || reduceMotion || talking) return;
    let alive = true;
    let controls;

    (async () => {
      await sleep(400 + index * 700);
      while (alive) {
        const from = x.get();
        const target = laneMin + Math.random() * (laneMax - laneMin);
        const distance = Math.abs(target - from);
        if (distance > 24) {
          setFacing(target > from ? 1 : -1);
          setWalking(true);
          controls = animate(x, target, { duration: distance / 45, ease: "linear" });
          await controls;
          if (!alive) return;
          setWalking(false);
        }
        await sleep(1400 + Math.random() * 2600);
      }
    })();

    return () => {
      alive = false;
      controls?.stop();
    };
  }, [range, laneMin, laneMax, index, reduceMotion, talking, x]);

  useEffect(() => {
    if (!talking) return;
    const t = setTimeout(() => setTalking(false), 3200);
    return () => clearTimeout(t);
  }, [talking]);

  const greet = () => {
    sfx("perk", { pitch: [1, 0.84, 1.18][index % 3] });
    setWalking(false);
    setTalking(true);
    setJumps((n) => n + 1);
  };

  return (
    <motion.div className="walker" style={{ x, width: robotWidth, zIndex: talking ? 3 : 1 }}>
      <AnimatePresence>
        {talking && (
          <motion.p
            className="speech"
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {bot.line}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className="robot-button"
        aria-label={`${bot.title} robot: ${bot.line}`}
        onClick={greet}
        key={jumps}
        initial={false}
        animate={jumps && !reduceMotion ? { y: [0, -34, 0, -8, 0] } : { y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <span className="robot-flip" style={{ transform: `scaleX(${facing})` }}>
          <Robot
            id={bot.id}
            accent={bot.accent}
            size={robotWidth}
            pose={talking ? "waving" : walking ? "walking" : "idle"}
          />
        </span>
      </motion.button>
    </motion.div>
  );
}

function Workshop({ bots }) {
  const trayRef = useRef(null);
  const [width, setWidth] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = trayRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="workshop">
      <div className="workshop-tray inset" ref={trayRef}>
        <div className="workshop-floor" aria-hidden="true" />
        {width > 0 &&
          bots.map((bot, i) => (
            <Walker
              key={bot.id}
              bot={bot}
              index={i}
              count={bots.length}
              trayWidth={width}
              reduceMotion={reduceMotion}
            />
          ))}
      </div>
      <figcaption>Tap a robot to meet the stack.</figcaption>
    </figure>
  );
}

export default Workshop;
