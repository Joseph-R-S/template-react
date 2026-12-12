import { useState } from 'react';
import { UserRound } from 'lucide-react';
import DropdownMenu from '../ui/form/DropdownMenu';

export default function Header({
  title,
  userName = 'Usuário',
  userEmail,
  avatarUrl,
  profileItems = [],
  avatarInputRef,
  onAvatarChange,
}) {
  const [failedAvatarUrl, setFailedAvatarUrl] = useState('');
  const showAvatar = avatarUrl && failedAvatarUrl !== avatarUrl;

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 md:h-16 md:px-6">
      <h1 className="min-w-0 flex-1 truncate font-semibold text-slate-700">{title}</h1>
      <div className="flex shrink-0 items-center gap-3">
        {onAvatarChange && (
          <input
            ref={avatarInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            aria-label="Selecionar foto de perfil"
            onChange={onAvatarChange}
          />
        )}
        <DropdownMenu
          label={
            <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-slate-100 text-slate-500">
              {showAvatar ? (
                <img
                  src={avatarUrl}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={() => setFailedAvatarUrl(avatarUrl)}
                />
              ) : (
                <UserRound size={20} />
              )}
            </span>
          }
          ariaLabel="Abrir opções do perfil"
          buttonClassName="!border-0 !bg-transparent !px-0 !py-0 !shadow-none hover:!bg-transparent"
          menuWidth={256}
          header={
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                {userName}
              </p>
              {userEmail && (
                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {userEmail}
                </p>
              )}
            </div>
          }
          items={profileItems}
        />
      </div>
    </header>
  );
}
