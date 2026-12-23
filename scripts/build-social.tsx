import React from 'react';
import { ImageResponse } from 'next/og';
import { readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { dimensions } from '../lib/social-image';
import { journalUrl, SITE } from '../lib/site';

// Read Next's final metadata so any new section, story or editorial page
// gets the same asset in Open Graph, Twitter and the static Worker export.
function content(html: string, key: string) {
  const value = html.match(
    new RegExp('<meta (?:property|name)="' + key + '" content="([^"]*)"'),
  )?.[1];
  if (!value) throw new Error('Missing ' + key);
  return value.replace(
    /&(amp|quot|lt|gt|#x27|#39);/g,
    (_, name: string) =>
      ({ amp: '&', quot: '"', lt: '<', gt: '>', '#x27': "'", '#39': "'" })[
        name
      ]!,
  );
}

function Landscape() {
  return (
    <svg width="410" height="630" viewBox="0 0 410 630">
      <rect width="410" height="630" fill="#dbe4c4" />
      <circle cx="268" cy="210" r="118" fill="#f3b84d" />
      <path d="M0 279 Q108 205 252 300 L410 276 V630 H0Z" fill="#a2b568" />
      <path d="M0 348 Q195 257 410 239 V630 H0Z" fill="#6c915c" />
      <path d="M0 292 Q236 305 410 447 V630 H0Z" fill="#3c714d" />
      <path d="M0 432 Q182 343 410 329 V630 H0Z" fill="#204f3f" />
      {Array.from({ length: 14 }, (_, i) => (
        <path
          key={i}
          d={
            'M ' +
            (149 + i * 17) +
            ' 361 Q ' +
            (30 + i * 32) +
            ' 408 ' +
            (-320 + i * 78) +
            ' 636'
          }
          fill="none"
          stroke="#719664"
          strokeWidth="5"
        />
      ))}
      <path d="M0 478 Q215 511 410 623 V630 H0Z" fill="#103b30" />
      <g transform="translate(40 79) rotate(-13 110 247)" fill="#123d32">
        <path d="M110 449 V106" stroke="#123d32" strokeWidth="8" />
        <path d="M110 113 Q74 81 110 0 Q146 81 110 113" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={'translate(0 ' + 43 * i + ')'}>
            <path d="M111 149 Q55 144 47 74 Q104 94 111 149" />
            <path d="M109 149 Q165 144 173 74 Q116 94 109 149" />
          </g>
        ))}
        <path d="M112 410 Q24 375 14 279 Q82 305 112 410 M110 427 Q198 375 208 286 Q140 315 110 427" />
      </g>
    </svg>
  );
}

async function render(title: string, label: string) {
  const size =
    title.length > 85
      ? 43
      : title.length > 61
        ? 51
        : title.length > 43
          ? 58
          : 65;
  const res = new ImageResponse(
    <div
      style={{
        display: 'flex',
        width: '100%',
        height: '100%',
        background: '#103b30',
        color: '#fffbed',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 790,
          padding: '55px 58px 49px 64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            fontSize: 34,
            letterSpacing: -1,
          }}
        >
          <svg width="46" height="46" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="22"
              stroke="#e8bd67"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M10 33 Q24 24 38 33 M24 28 L24 14"
              stroke="#dbe4c4"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M24 24 Q13 25 12 14 Q23 14 24 24 M24 19 Q24 8 35 9 Q35 19 24 19"
              fill="#dbe4c4"
            />
          </svg>
          <span style={{ marginLeft: 14 }}>AgricultureID</span>
          <span style={{ marginLeft: 10, color: '#f2c56c' }}>Journal</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              color: '#e4c47e',
              fontSize: 20,
              letterSpacing: 4,
              marginBottom: 22,
            }}
          >
            {label.toUpperCase()}
          </span>
          <div
            style={{
              fontSize: size,
              letterSpacing: -1.6,
              lineHeight: 1.13,
              wordBreak: 'break-word',
            }}
          >
            {title}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            borderTop: '1px solid #6d8d77',
            paddingTop: 20,
            color: '#cce0bd',
            fontSize: 22,
          }}
        >
          agricultureid.com/journal
        </div>
      </div>
      <Landscape />
    </div>,
    dimensions,
  );
  return Buffer.from(await res.arrayBuffer());
}

async function build() {
  const dir = join('out', 'social');
  mkdirSync(dir, { recursive: true });
  const seen = new Set<string>();
  const prefix = journalUrl('social') + '/';
  for (const file of readdirSync('out', {
    recursive: true,
    encoding: 'utf8',
  })) {
    if (
      !file.endsWith('.html') ||
      file === '404.html' ||
      file.startsWith('404/')
    )
      continue;
    const body = readFileSync(join('out', file), 'utf8');
    const url = content(body, 'og:image');
    if (
      !url.startsWith(prefix) ||
      !/^([a-f0-9]{20})\.png$/.test(url.slice(prefix.length)) ||
      seen.has(url) ||
      content(body, 'twitter:image') !== url
    )
      throw new Error('Invalid social image for ' + file);
    const path = content(body, 'og:url')
      .slice(journalUrl().length)
      .split('/')
      .filter(Boolean);
    const label =
      path.length === 2
        ? path[0]!.replaceAll('-', ' ')
        : path.length
          ? 'Journal directory'
          : 'Field notes';
    const title = content(body, 'og:image:alt');
    const png = await render(
      title,
      label === SITE.platform.toLowerCase() ? 'About the platform' : label,
    );
    writeFileSync(join(dir, basename(url)), png);
    seen.add(url);
  }
  if (!seen.size) throw new Error('No social images emitted');
  console.log('Journal social images generated', seen.size);
}

build().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
