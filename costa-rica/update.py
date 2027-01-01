#!/usr/bin/env python3
"""Writes data.json: an 8-day hourly forecast for eight surf beaches in Costa Rica.

Source: the public Open-Meteo database on AWS (CC-BY 4.0, https://registry.opendata.aws/open-meteo/).
Waves, swell, tide and sea temperature: Meteo-France / Copernicus Marine. Wind, air and UV: NOAA GFS.
data.json is replaced only when every beach has a full, plausible forecast.

Needs: pip install -r requirements.txt
"""
import json, math, os, sys, time
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone

import fsspec
import numpy as np
import omfiles

HERE = os.path.dirname(os.path.abspath(__file__))
CR = timezone(timedelta(hours=-6))  # Costa Rica has no summer time
HOURS = 8 * 24  # one spare day, so a full week is left after midnight and until the next update

BEACHES = {  # id: (latitude, longitude)
    'tamarindo': (10.300, -85.843), 'nosara': (9.937, -85.672), 'santa-teresa': (9.645, -85.170),
    'jaco': (9.612, -84.632), 'hermosa': (9.560, -84.578), 'dominical': (9.250, -83.862),
    'pavones': (8.392, -83.142), 'puerto-viejo': (9.659, -82.752)}

# model: (first latitude, first longitude, latitude step, longitude step)
GRID = {
    'meteofrance_wave': (-80, -180, 1 / 12, 1 / 12),
    'meteofrance_currents': (-80 + 1 / 24, -180 + 1 / 24, 1 / 12, 1 / 12),
    'meteofrance_sea_surface_temperature': (-80 + 1 / 24, -180 + 1 / 24, 1 / 12, 1 / 12),
    'ncep_gfs013': (-89.912125, -180, 2 * 89.912125 / 1535, 360 / 3072)}

# name in data.json: (model, variable)
VARS = {
    'wave': ('meteofrance_wave', 'wave_height'), 'swell': ('meteofrance_wave', 'swell_wave_height'),
    'per': ('meteofrance_wave', 'swell_wave_period'), 'sdir': ('meteofrance_wave', 'swell_wave_direction'),
    'swell2': ('meteofrance_wave', 'secondary_swell_wave_height'), 'per2': ('meteofrance_wave', 'secondary_swell_wave_period'),
    'sdir2': ('meteofrance_wave', 'secondary_swell_wave_direction'),
    'tide': ('meteofrance_currents', 'sea_level_height_msl'),
    'water': ('meteofrance_sea_surface_temperature', 'sea_surface_temperature'),
    'u': ('ncep_gfs013', 'wind_u_component_10m'), 'v': ('ncep_gfs013', 'wind_v_component_10m'),
    'air': ('ncep_gfs013', 'temperature_2m'), 'uv': ('ncep_gfs013', 'uv_index')}

fs = fsspec.filesystem('s3', anon=True, default_cache_type='none')


def retry(fn, tries=3):
    for n in range(tries):
        try:
            return fn()
        except Exception:
            if n == tries - 1:
                raise
            time.sleep(2 * (n + 1))


def meta(model):
    return retry(lambda: json.loads(fs.cat(f'openmeteo/data/{model}/static/meta.json')))


def read(var, model, m, start):
    """{beach: (times, values, distance in km)} from the nearest grid point that has data."""
    step, per_chunk = m['temporal_resolution_seconds'], m['chunk_time_length']
    span = step * per_chunk
    t0, t1 = start - step, start + HOURS * 3600 + step
    la0, lo0, dy, dx = GRID[model]
    readers = [(c, retry(lambda c=c: omfiles.OmFileReader.from_fsspec(fs, f'openmeteo/data/{model}/{var}/chunk_{c}.om')))
               for c in range(t0 // span, t1 // span + 1) if c * span <= m['data_end_time']]
    out = {}
    for beach, (lat, lon) in BEACHES.items():
        j0, i0 = round((lat - la0) / dy), round((lon - lo0) / dx)
        near = sorted((math.hypot((la0 + j * dy - lat) * 111, (lo0 + i * dx - lon) * 109), j, i)
                      for j in range(j0 - 2, j0 + 3) for i in range(i0 - 2, i0 + 3))
        for km, j, i in near:
            ts, vs = [], []
            for c, r in readers:
                v = retry(lambda: np.asarray(r[j, i, :], dtype=float).ravel())
                for k in np.flatnonzero(np.isfinite(v)):
                    t = c * span + int(k) * step
                    if t0 <= t <= t1:
                        ts.append(t)
                        vs.append(float(v[k]))
            if ts:
                out[beach] = (ts, vs, km)
                break
        else:
            sys.exit(f'ERROR: no {var} near {beach}')
    return out


def hourly(ts, vs, hours, name, beach, angle=False):
    if ts[0] > hours[0] or ts[-1] < hours[-1] - 6 * 3600:
        sys.exit(f'ERROR: {name} for {beach} does not cover the 8 days')
    if angle:  # interpolate a direction through its unit vector, so 350 -> 10 passes north
        rad = np.radians(vs)
        return np.degrees(np.arctan2(np.interp(hours, ts, np.sin(rad)), np.interp(hours, ts, np.cos(rad)))) % 360
    return np.interp(hours, ts, vs)


def main():
    now = datetime.now(CR)
    start = int(now.replace(hour=0, minute=0, second=0, microsecond=0).timestamp())
    hours = [start + h * 3600 for h in range(HOURS)]
    metas = {m: meta(m) for m in GRID}
    with ThreadPoolExecutor(5) as ex:
        jobs = {k: ex.submit(read, var, model, metas[model], start) for k, (model, var) in VARS.items()}
        raw = {k: j.result() for k, j in jobs.items()}

    beaches = {}
    for b in BEACHES:
        x = {k: hourly(*raw[k][b][:2], hours, k, b, angle=k in ('sdir', 'sdir2')) for k in VARS}
        wind = np.hypot(x['u'], x['v']) * 3.6
        wdir = np.degrees(np.arctan2(-x['u'], -x['v'])) % 360  # where the wind comes from
        for name, a, lo, hi in (('wave', x['wave'], 0, 12), ('per', x['per'], 0, 30), ('wind', wind, 0, 250),
                                ('water', x['water'], 15, 36), ('air', x['air'], 5, 45), ('tide', x['tide'], -4, 4)):
            if a.min() < lo or a.max() > hi:
                sys.exit(f'ERROR: {name} for {b} out of range: {a.min():.2f} to {a.max():.2f}')
        ints = lambda a: [int(round(v)) for v in a]
        beaches[b] = {
            'wave': ints(x['wave'] * 100), 'swell': ints(x['swell'] * 100), 'per': [round(float(v), 1) for v in x['per']],
            # the wave model stores where the swell travels to; surfers use where it comes from
            'sdir': [(v + 180) % 360 for v in ints(x['sdir'])], 'swell2': ints(x['swell2'] * 100),
            'per2': [round(float(v), 1) for v in x['per2']], 'sdir2': [(v + 180) % 360 for v in ints(x['sdir2'])],
            'wind': ints(wind), 'wdir': [v % 360 for v in ints(wdir)],
            'tide': ints(x['tide'] * 100), 'air': ints(x['air']), 'uv': ints(x['uv']),
            'water': round(float(np.mean(x['water'][:24])), 1), 'km': round(raw['wave'][b][2])}

    data = {'start': start, 'updated': int(time.time()), 'beaches': beaches}
    tmp = os.path.join(HERE, 'data.json.tmp')
    with open(tmp, 'w') as f:
        json.dump(data, f, separators=(',', ':'))
    os.replace(tmp, os.path.join(HERE, 'data.json'))
    print(f'OK {now:%d/%m %H:%M} Costa Rica time')
    for b, d in beaches.items():
        print(f"{b:13s} wave {min(d['wave'])}-{max(d['wave'])} cm, period {min(d['per'])}-{max(d['per'])} s, "
              f"tide {min(d['tide'])}..{max(d['tide'])} cm, water {d['water']}, point {d['km']} km away")


if __name__ == '__main__':
    main()
