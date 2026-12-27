import type { ReactNode } from 'react';

// COLOR.M 채널 링크 (colorm.net에 연결된 주소와 동일). 아이콘은 '끌리는 색 다이어리' 앱과 같은 그림
const LINKS: { label: string; href: string; art: ReactNode }[] = [
  {
    label: '홈페이지',
    href: 'https://colorm.net',
    art: <path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z" />,
  },
  {
    label: '블로그',
    href: 'https://blog.naver.com/mlyoo71',
    art: (
      <>
        <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.5L12 20.5 9.5 17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
        <path d="M9.7 7v6.5" />
        <circle cx="12" cy="11.3" r="2.3" />
      </>
    ),
  },
  {
    label: '인스타그램',
    href: 'https://www.instagram.com/colorm_milan/',
    art: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.7" />
        <path d="M16.6 7.4h.01" strokeWidth="2.4" />
      </>
    ),
  },
  {
    label: '유튜브',
    href: 'https://www.youtube.com/@%EC%BB%AC%EB%9F%AC%EC%97%A0',
    art: (
      <>
        <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
        <path d="M10.3 9.2v5.6l4.7-2.8z" fill="currentColor" />
      </>
    ),
  },
];

export function Footer() {
  return (
    <footer className="mt-10 px-5 pb-8 pt-6 text-center">
      <div className="mx-auto max-w-[400px]">
        <a href="https://colorm.net" target="_blank" rel="noopener noreferrer" className="inline-block">
          <img
            src={`${import.meta.env.BASE_URL}colorm-logo.png`}
            alt="COLOR·M"
            className="mx-auto h-6 w-auto"
          />
        </a>

        <nav aria-label="COLOR.M 채널" className="mt-4 flex justify-center gap-3">
          {LINKS.map(({ label, href, art }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card text-ink transition-colors hover:border-magenta-deep hover:text-magenta-deep"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-[23px] w-[23px]"
              >
                {art}
              </svg>
            </a>
          ))}
        </nav>

        <p className="mt-4 font-mono text-[13px] text-ink-sub/80">
          © COLOR.M ·{' '}
          <a href="https://colorm.net" target="_blank" rel="noopener noreferrer" className="hover:text-magenta">
            colorm.net
          </a>
        </p>
      </div>
    </footer>
  );
}
