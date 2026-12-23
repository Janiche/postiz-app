export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import { Logo } from '@gitroom/frontend/components/new-layout/logo';
import loadDynamic from 'next/dynamic';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { BrandPanelComponent } from '@gitroom/frontend/components/auth/brand.panel.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-newBgColor flex flex-1 min-h-screen w-screen text-newTextColor">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[28px] px-[20px] lg:py-[40px] lg:px-[48px] flex-1 lg:w-[560px] lg:flex-none">
          <Logo />
          <div className="w-full max-w-[400px] mx-auto flex flex-1 items-center py-[40px]">
            {children}
          </div>
        </div>
        <BrandPanelComponent />
      </div>
    </MantineWrapper>
  );
}
