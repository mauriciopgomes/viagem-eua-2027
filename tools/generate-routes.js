#!/usr/bin/env node
/**
 * generate-routes.js — Refresh selected OSRM route estimates
 *
 * Calls public OSRM APIs for selected transfer days and updates the geometry
 * and distance blocks. Review the suggested roads and seasonal access before
 * publishing; schematic waypoints are not validated navigation inputs.
 *
 * Usage: node tools/generate-routes.js <day> [<day> ...]
 */

const fs = require('fs');
const path = require('path');

const { dayWaypoints, routeDayOrder, encodedRoutes, routeDistanceKm } = require('../route-data.js');

const OSRM_BASES = [
    'https://routing.openstreetmap.de/routed-car/route/v1/driving',
    'https://router.project-osrm.org/route/v1/driving'
];

async function fetchOsrmEstimate(dayNum, coords) {
    const failures = [];
    for (const base of OSRM_BASES) {
        try {
            console.log(`  Day ${dayNum}: ${new URL(base).hostname}`);
            const resp = await fetch(`${base}/${coords}?overview=full&geometries=polyline`, {
                signal: AbortSignal.timeout(20000)
            });
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const data = await resp.json();
            const route = data.routes && data.routes[0];
            if (data.code !== 'Ok' || !route || typeof route.geometry !== 'string' || !route.geometry ||
                !Number.isFinite(route.distance) || route.distance <= 0) {
                throw new Error(data.message || data.code || 'Invalid route');
            }
            (data.waypoints || []).forEach((point, index) => {
                if (point.distance > 1000) console.warn(`         waypoint ${index + 1} snapped ${(point.distance / 1000).toFixed(1)} km; review`);
            });
            return route;
        } catch (error) {
            failures.push(`${new URL(base).hostname}: ${error.message}`);
        }
    }
    throw new Error(`OSRM failed for day ${dayNum}: ${failures.join('; ')}`);
}

async function fetchRoute(dayNum, waypoints) {
    // OSRM expects lng,lat (not lat,lng)
    const coords = waypoints.map(p => p[1] + ',' + p[0]).join(';');
    const route = await fetchOsrmEstimate(dayNum, coords);
    const km = route.distance / 1000;
    console.log(`         → ${km.toFixed(1)} km, ~${(route.duration / 60).toFixed(0)} min`);

    // Simplify: decode, reduce points with Douglas-Peucker-like distance filter, re-encode
    const points = decodePoly(route.geometry);
    const simplified = simplifyPoints(points, 0.0003); // ~30m tolerance
    console.log(`         → simplified: ${points.length} → ${simplified.length} pts`);
    return { geometry: encodePoly(simplified), km };
}

// Decode Google polyline
function decodePoly(encoded) {
    const points = [];
    let i = 0, lat = 0, lng = 0;
    while (i < encoded.length) {
        let b, shift = 0, result = 0;
        do { b = encoded.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
        lat += (result & 1) ? ~(result >> 1) : (result >> 1);
        shift = 0; result = 0;
        do { b = encoded.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
        lng += (result & 1) ? ~(result >> 1) : (result >> 1);
        points.push([lat / 1e5, lng / 1e5]);
    }
    return points;
}

// Encode points to Google polyline
function encodePoly(points) {
    let prevLat = 0, prevLng = 0, out = '';
    for (const [lat, lng] of points) {
        const iLat = Math.round(lat * 1e5);
        const iLng = Math.round(lng * 1e5);
        out += encodeValue(iLat - prevLat) + encodeValue(iLng - prevLng);
        prevLat = iLat;
        prevLng = iLng;
    }
    return out;
}

function encodeValue(v) {
    v = v < 0 ? ~(v << 1) : (v << 1);
    let out = '';
    while (v >= 0x20) {
        out += String.fromCharCode((0x20 | (v & 0x1f)) + 63);
        v >>= 5;
    }
    out += String.fromCharCode(v + 63);
    return out;
}

// Simplified Douglas-Peucker: perpendicular distance filter
function simplifyPoints(pts, tolerance) {
    if (pts.length <= 2) return pts;
    return rdp(pts, 0, pts.length - 1, tolerance);
}

function rdp(pts, start, end, tol) {
    let maxDist = 0, maxIdx = 0;
    for (let i = start + 1; i < end; i++) {
        const d = perpDist(pts[i], pts[start], pts[end]);
        if (d > maxDist) { maxDist = d; maxIdx = i; }
    }
    if (maxDist > tol) {
        const left = rdp(pts, start, maxIdx, tol);
        const right = rdp(pts, maxIdx, end, tol);
        return left.concat(right.slice(1));
    }
    return [pts[start], pts[end]];
}

function perpDist(p, a, b) {
    const dx = b[1] - a[1], dy = b[0] - a[0];
    const mag = Math.sqrt(dx * dx + dy * dy);
    if (mag === 0) return Math.sqrt((p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2);
    return Math.abs(dy * (p[1] - a[1]) - dx * (p[0] - a[0])) / mag;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
    console.log('🗺️  OSRM Route Generator\n');

    const requestedDays = [...new Set(process.argv.slice(2).map(Number))];
    if (!requestedDays.length || requestedDays.some(day => !routeDayOrder.includes(day))) {
        throw new Error('Indique um ou mais dias de deslocamento: ' + routeDayOrder.join(', '));
    }
    const routes = { ...encodedRoutes };
    const distances = { ...routeDistanceKm };

    for (const day of requestedDays) {
        const { geometry, km } = await fetchRoute(day, dayWaypoints[day]);
        routes[day] = geometry;
        distances[day] = km;
        // Be nice to the public OSRM server
        await sleep(1200);
    }

    const outPath = path.join(__dirname, '..', 'route-data.js');
    let output = fs.readFileSync(outPath, 'utf8');
    for (const [name, values] of Object.entries({ encodedRoutes: routes, routeDistanceKm: distances })) {
        const block = new RegExp(`^var ${name} = \\{(?:\\n[\\s\\S]*?^)?\\};$`, 'm');
        if (!block.test(output)) throw new Error(`${name} block not found`);
        const entries = routeDayOrder.filter(day => values[day]).map(day => `    ${day}: ${JSON.stringify(values[day])},`);
        output = output.replace(block, () => `var ${name} = {\n${entries.join('\n')}\n};`);
    }
    fs.writeFileSync(outPath, output, 'utf8');

    console.log(`\n✅ Updated days ${requestedDays.join(', ')} in ${outPath}. Review before publishing.`);
}

main().catch(err => { console.error('❌', err); process.exit(1); });
