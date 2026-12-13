import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
export const dynamic = 'force-dynamic';
import { Register } from '@gitroom/frontend/components/auth/register';
import { Metadata } from 'next';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';
import Link from 'next/link';
import { Button } from '@gitroom/react/form/button';
import { getT } from '@gitroom/react/translation/get.translation.service.backend';
import { LoginWithOidc } from '@gitroom/frontend/components/auth/login.with.oidc';
export const metadata: Metadata = {
  title: `${isGeneralServerSide() ? 'Nowhen Archive' : 'Gitroom'} Register`,
  description: '',
};
export default async function Auth(params: {searchParams: Promise<{provider: string}>}) {
  const t = await getT();
  if (process.env.DISABLE_REGISTRATION === 'true') {
    const canRegister = (
      await (await internalFetch('/auth/can-register')).json()
    ).register;
    if (!canRegister && !(await params?.searchParams)?.provider) {
      return (
        <div className="flex flex-col flex-1">
          <LoginWithOidc />
          <h1 className="text-[40px] leading-[44px] font-[700] text-start mb-[32px]">
            {t('registration_is_disabled', 'Registration is disabled')}
          </h1>
          <Link href="/auth/login">
            <Button className="w-full !h-[48px] font-[700]">
              {t('login_instead', 'Sign in')}
            </Button>
          </Link>
        </div>
      );
    }
    return <Register showLogin={!canRegister} />;
  }
  return <Register showLogin={true} />;
}
