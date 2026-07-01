import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function TextFillHero(props) {
    const { rootRef, reducedMotion, heading = 'LOADING', cycleSec = 3.4, holdAtFullSec = 0.8, loopAnimation = true, outlineColor = '#3a3f4a', fillColor = '#5b8def', fontSize = 200, strokeWidth = 1.5, headingFontFamily = 'Inter', headingFontWeight = '900', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '900';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const fillRef = React.useRef(null);
    const t = React.useRef(0);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion)
            return;
        t.current += delta;
        // Loop on  → ramp from 0 → 1 over cycleSec, hold at 1 for
        //             holdAtFullSec, then restart.
        // Loop off → ramp 0 → 1 once and stay at 1.
        let pct = 0;
        if (loopAnimation) {
            const totalCycle = Math.max(0.2, cycleSec + holdAtFullSec);
            const local = t.current % totalCycle;
            pct = local < cycleSec ? local / Math.max(0.05, cycleSec) : 1;
        }
        else {
            pct = Math.min(1, t.current / Math.max(0.05, cycleSec));
        }
        if (fillRef.current) {
            fillRef.current.style.clipPath = `inset(${(1 - pct) * 100}% 0 0 0)`;
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-tfl-wrap", style: { fontFamily: ff, fontWeight: weight, fontSize: `${Math.max(28, fontSize)}px` }, children: [_jsx("div", { className: "crazygl-tfl-stroke", style: { color: outlineColor, WebkitTextStroke: `${strokeWidth}px ${outlineColor}` }, children: heading }), _jsx("div", { ref: fillRef, className: "crazygl-tfl-fill", style: { color: fillColor }, children: heading })] }) })] }));
}
export default function TextFill(props) { return _jsx(CrazyGLWrapper, { hero: TextFillHero, metadata: metadata, ...props }); }
export { metadata };
