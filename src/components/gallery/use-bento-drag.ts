"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PhotoItem } from "@/types/portfolio";

interface ActiveDrag {
  index: number;
  pointerId: number;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  engaged: boolean;
  isTouch: boolean;
}

export function useBentoDrag(initialPhotos: PhotoItem[]) {
  const [items, setItems] = useState<PhotoItem[]>(() => [...initialPhotos]);
  const [dragRender, setDragRender] = useState<{
    index: number;
    dx: number;
    dy: number;
  } | null>(null);
  const [isReordered, setIsReordered] = useState(false);

  const dragRef = useRef<ActiveDrag | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);

  const shiftItem = useCallback((from: number, to: number) => {
    if (from === to) return;
    setItems((prev) => {
      if (to < 0 || to >= prev.length || from === to) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setIsReordered(true);
  }, []);

  const resetOrder = useCallback(() => {
    setItems([...initialPhotos]);
    setIsReordered(false);
  }, [initialPhotos]);

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  const finishDrag = useCallback(
    (commit: boolean) => {
      clearHoldTimer();
      const d = dragRef.current;
      dragRef.current = null;
      if (!d || !d.engaged) {
        setDragRender(null);
        return;
      }

      document.body.style.cursor = "";
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 80);

      const dist = d.dx + d.dy;
      if (commit && Math.abs(dist) > 50) {
        const target =
          dist > 0
            ? Math.min(d.index + 1, items.length - 1)
            : Math.max(d.index - 1, 0);
        if (target !== d.index) {
          shiftItem(d.index, target);
        }
      }
      setDragRender(null);
    },
    [clearHoldTimer, items.length, shiftItem]
  );

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d || e.pointerId !== d.pointerId) return;
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;

      if (!d.engaged) {
        if (Math.hypot(dx, dy) < 4) return;
        if (d.isTouch) {
          clearHoldTimer();
          dragRef.current = null;
          return;
        }
        d.engaged = true;
        document.body.style.cursor = "grabbing";
      }

      d.dx = dx;
      d.dy = dy;
      setDragRender({ index: d.index, dx, dy });
    };

    const onPointerUp = () => finishDrag(true);
    const onPointerCancel = () => finishDrag(false);
    const onTouchMove = (e: TouchEvent) => {
      if (dragRef.current?.engaged) e.preventDefault();
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    window.addEventListener("touchmove", onTouchMove, { passive: false });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("touchmove", onTouchMove);
      clearHoldTimer();
      document.body.style.cursor = "";
    };
  }, [clearHoldTimer, finishDrag]);

  const handleTilePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, index: number) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const isTouch = e.pointerType !== "mouse";
      const drag: ActiveDrag = {
        index,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        dx: 0,
        dy: 0,
        engaged: false,
        isTouch,
      };
      dragRef.current = drag;

      if (isTouch) {
        holdTimerRef.current = window.setTimeout(() => {
          if (dragRef.current === drag) {
            drag.engaged = true;
            document.body.style.cursor = "grabbing";
            if (typeof navigator !== "undefined" && "vibrate" in navigator) {
              try {
                navigator.vibrate(12);
              } catch {
                // Ignore unsupported vibrate
              }
            }
            setDragRender({ index, dx: 0, dy: 0 });
          }
        }, 350);
      }
    },
    []
  );

  return {
    items,
    dragRender,
    dragRef,
    suppressClickRef,
    isReordered,
    shiftItem,
    resetOrder,
    handleTilePointerDown,
  };
}
