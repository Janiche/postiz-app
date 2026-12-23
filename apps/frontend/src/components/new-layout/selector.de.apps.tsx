'use client';

import { FC, useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

// The three apps of the studio, the same in the three of them (Script-Studio
// and Reel-Studio have this menu too). Each one is found by its port on the
// address this page was opened with (localhost, Tailscale...), so it works
// from any device without setting anything
const APPS = [
  { nombre: 'Script-Studio', clave: 'apps_write', para: 'Write', puerto: 4400 },
  { nombre: 'Reel-Studio', clave: 'apps_make', para: 'Make the videos', puerto: 4300 },
  { nombre: 'Postiz', clave: 'apps_publish', para: 'Publish', puerto: 4200 },
];
const ACTUAL = 'Postiz';

const direccion = (puerto: number) =>
  `${window.location.protocol}//${window.location.hostname}:${puerto}`;

// The app's mark at the top of the menu: it opens the list of the apps
export const SelectorDeApps: FC = () => {
  const t = useT();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) =>
      !caja.current?.contains(e.target as Node) && setAbierto(false);
    const escape = (e: KeyboardEvent) => e.key === 'Escape' && setAbierto(false);
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('mousedown', fuera);
      document.removeEventListener('keydown', escape);
    };
  }, [abierto]);

  return (
    <div ref={caja} className="relative">
      <button
        type="button"
        title={t('apps_switch', 'Switch app')}
        aria-haspopup="menu"
        aria-expanded={abierto}
        onClick={() => setAbierto(!abierto)}
        className="w-[44px] h-[44px] rounded-[12px] bg-newAccent flex items-center justify-center text-white text-[18px] font-[700]"
      >
        {ACTUAL.charAt(0)}
      </button>
      {abierto && (
        <div
          role="menu"
          className="absolute start-[52px] top-0 z-[500] w-[240px] p-[6px] rounded-[12px] bg-newBgColorInner border border-newTableBorder shadow-[0_12px_32px_rgba(0,0,0,0.5)] flex flex-col gap-[2px]"
        >
          {APPS.map(({ nombre, clave, para, puerto }) => {
            const aqui = nombre === ACTUAL;
            return (
              <a
                key={nombre}
                role="menuitem"
                href={aqui ? '/' : direccion(puerto)}
                aria-current={aqui ? 'page' : undefined}
                className={clsx(
                  'flex items-center gap-[10px] p-[8px] rounded-[8px] hover:bg-boxHover transition-colors',
                  aqui && 'bg-boxHover'
                )}
              >
                <span className="w-[32px] h-[32px] shrink-0 rounded-[8px] bg-newAccent text-white flex items-center justify-center text-[14px] font-[700]">
                  {nombre.charAt(0)}
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="text-[14px] font-[600] text-newTextColor">
                    {nombre}
                  </span>
                  <span className="text-[12px] text-textItemBlur">
                    {aqui ? t('apps_here', 'You are here') : t(clave, para)}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
};
