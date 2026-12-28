import { useEffect, useRef, useState } from "react";

// Adds the "show" class once an element scrolls into view.
export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("show"); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// Counts from 0 to the target number when the element becomes visible.
export function useCountUp(target, run) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setValue(target); return; }
    let start;
    let frame;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / 1200, 1);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, run]);
  return value;
}

// Types out each phrase, pauses, then deletes it.
export function useTypewriter(phrases) {
  const [text, setText] = useState("");
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setText(phrases[0]); return; }
    let i = 0, j = 0, deleting = false, timer;
    const tick = () => {
      const word = phrases[i];
      if (!deleting) {
        j++;
        setText(word.slice(0, j));
        if (j === word.length) { deleting = true; timer = setTimeout(tick, 1600); return; }
        timer = setTimeout(tick, 60);
      } else {
        j--;
        setText(word.slice(0, j));
        if (j === 0) { deleting = false; i = (i + 1) % phrases.length; timer = setTimeout(tick, 300); return; }
        timer = setTimeout(tick, 30);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}
