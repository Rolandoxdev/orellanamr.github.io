import { useEffect, useRef, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";

/**
 * ScrollStats
 * Thin metrics band placed right after the hero (before #techStack).
 *
 * Animation strategy (low cost, no motion sickness):
 * - Numbers count up ONCE when the band enters the viewport, driven by a
 *   single IntersectionObserver + requestAnimationFrame easing loop.
 * - The count loop writes `textContent` directly on a ref, so the 1.2s
 *   animation causes zero React re-renders.
 * - Entrance micro-motion reuses the global [data-scroll-reveal] system
 *   (opacity/transform CSS transitions) instead of new scroll listeners.
 * - `prefers-reduced-motion` (or no IntersectionObserver) renders final
 *   values immediately.
 */

const COUNT_DURATION_MS = 1200;

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const StatNumber = ({ value, suffix, active, animate, locale, size }) => {
  const numberRef = useRef(null);

  useEffect(() => {
    const node = numberRef.current;
    if (!node || !animate || !active) return undefined;

    let frameId;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / COUNT_DURATION_MS, 1);
      const current = Math.round(value * easeOutCubic(progress));
      node.textContent = current.toLocaleString(locale);
      if (progress < 1) frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, animate, locale, value]);

  return (
    <Typography
      component="span"
      variant="pixelFont"
      sx={{
        display: "inline-flex",
        alignItems: "baseline",
        fontSize: size,
        lineHeight: 1.1,
        color: "#0F4C5C",
      }}
    >
      <span ref={numberRef}>{value.toLocaleString(locale)}</span>
      <Box component="span" aria-hidden="true" sx={{ color: "#43C59E", ml: "2px" }}>
        {suffix}
      </Box>
    </Typography>
  );
};

StatNumber.propTypes = {
  value: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  active: PropTypes.bool,
  animate: PropTypes.bool,
  locale: PropTypes.string.isRequired,
  size: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
};

const STAT_SIZES = {
  solo: { xs: "2.2rem", md: "2.8rem" },
  pair: { xs: "1.5rem", md: "1.9rem" },
};

const statLabelSx = {
  fontSize: { xs: "0.8rem", md: "0.9rem" },
  maxWidth: 260,
};

const ScrollStats = () => {
  const { t, i18n } = useTranslation();
  const bandRef = useRef(null);
  const [reduced] = useState(prefersReducedMotion);
  const [active, setActive] = useState(
    () => prefersReducedMotion() || !("IntersectionObserver" in window)
  );
  const activeRef = useRef(active);

  const locale = i18n.resolvedLanguage?.toLowerCase().startsWith("es")
    ? "es-GT"
    : "en-US";
  const animate = !reduced;

  useEffect(() => {
    const node = bandRef.current;
    if (!node || activeRef.current) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activeRef.current = true;
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      component="section"
      ref={bandRef}
      aria-label={t("stats.band_label")}
      sx={{
        py: { xs: 4, md: 6 },
        px: { xs: 2, md: 4 },
        textAlign: "center",
        borderBottom: "1px solid rgba(15, 76, 92, 0.08)",
      }}
    >
      <Grid
        container
        justifyContent="center"
        sx={{ maxWidth: 960, mx: "auto" }}
      >
        <Grid
          item
          xs={12}
          sm={4}
          data-scroll-reveal
          sx={{ py: { xs: 2, md: 1 }, "--scroll-reveal-delay": "0ms" }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
            <StatNumber
              value={3}
              suffix="+"
              active={active}
              animate={animate}
              locale={locale}
              size={STAT_SIZES.solo}
            />
            <Typography variant="body2" color="text.secondary" sx={statLabelSx}>
              {t("stats.dev_years")}
            </Typography>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          sm={4}
          data-scroll-reveal
          sx={{ py: { xs: 2, md: 1 }, "--scroll-reveal-delay": "90ms" }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
            <StatNumber
              value={9}
              suffix="+"
              active={active}
              animate={animate}
              locale={locale}
              size={STAT_SIZES.solo}
            />
            <Typography variant="body2" color="text.secondary" sx={statLabelSx}>
              {t("stats.design_years")}
            </Typography>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          sm={4}
          data-scroll-reveal
          sx={{ py: { xs: 2, md: 1 }, "--scroll-reveal-delay": "180ms" }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{ display: "inline-flex", alignItems: "baseline", gap: 1.25 }}
            >
              <StatNumber
                value={7000}
                suffix="+"
                active={active}
                animate={animate}
                locale={locale}
                size={STAT_SIZES.pair}
              />
              <Typography
                component="span"
                variant="pixelFont"
                aria-hidden="true"
                sx={{
                  fontSize: { xs: "1.1rem", md: "1.4rem" },
                  color: "rgba(15, 76, 92, 0.4)",
                }}
              >
                /
              </Typography>
              <StatNumber
                value={150}
                suffix="+"
                active={active}
                animate={animate}
                locale={locale}
                size={STAT_SIZES.pair}
              />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={statLabelSx}>
              {t("stats.real_projects")}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ScrollStats;
