"use client";

import { useEffect } from "react";

const LED_TARGETS = [
  ".project-card",
  ".hero-portrait",
  ".hero-aside li",
  ".about-orbit-art",
  ".skill-group",
  ".skill-group li",
  ".contact",
  ".social-links a",
  ".direct-card",
  ".direct-form",
  ".direct-field",
  ".direct-aside-mark",
  ".direct-contact-links a",
  ".button",
  ".site-nav > a",
  ".nav-cta",
  ".menu-toggle",
  ".boot-start",
  ".boot-skip",
  ".hud-button",
  ".scroll-cue",
].join(",");

export default function InteractionEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const frameByElement = new WeakMap<HTMLElement, number>();

    const attach = (element: HTMLElement) => {
      if (element.dataset.ledEdge === "true") return;
      element.dataset.ledEdge = "true";
      element.insertAdjacentHTML(
        "beforeend",
        '<span class="box-pointer-glow" aria-hidden="true"></span><span class="box-led-edge" aria-hidden="true"></span>',
      );
    };

    const decorate = (root: ParentNode = document) => {
      if (root instanceof HTMLElement && root.matches(LED_TARGETS)) attach(root);
      root.querySelectorAll<HTMLElement>(LED_TARGETS).forEach((element) => {
        attach(element);
      });
    };

    decorate();

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
              target.setAttribute("data-led-visible", "true");
            } else {
              target.removeAttribute("data-led-visible");
            }
          });
        }, { rootMargin: "0px 0px -4% 0px", threshold: 0.12 })
      : null;

    document.querySelectorAll<HTMLElement>("[data-led-edge='true']").forEach((element) => {
      if (observer) observer.observe(element);
      else element.setAttribute("data-led-visible", "true");
    });

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          decorate(node);
          if (observer) {
            node.querySelectorAll<HTMLElement>("[data-led-edge='true']").forEach((element) => observer.observe(element));
            if (node.matches("[data-led-edge='true']")) observer.observe(node);
          }
        }
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    const onPointerMove = (event: PointerEvent) => {
      if (!supportsHover || reducedMotion.matches || event.pointerType === "touch") return;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-led-edge='true']") : null;
      if (!target) return;
      const previous = frameByElement.get(target);
      if (previous) cancelAnimationFrame(previous);
      const frame = requestAnimationFrame(() => {
        const bounds = target.getBoundingClientRect();
        target.style.setProperty("--cursor-x", `${event.clientX - bounds.left}px`);
        target.style.setProperty("--cursor-y", `${event.clientY - bounds.top}px`);
        frameByElement.delete(target);
      });
      frameByElement.set(target, frame);
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      mutations.disconnect();
      observer?.disconnect();
    };
  }, []);

  return null;
}
