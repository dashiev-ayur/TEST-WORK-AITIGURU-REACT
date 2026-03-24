import {
  IconBell,
  IconGlobe,
  IconMail,
  IconSlidersVertical,
} from "@/shared/icons";
import LogoutButton from "@/widgets/LogoutButton";

const iconButtonClass =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-800";

const HeaderButtons = () => {
  return (
    <div className="flex shrink-0 items-center gap-3 border-l border-gray-200 pl-3">
      <div className="flex items-center gap-0.5">
        <button type="button" className={iconButtonClass} aria-label="Язык">
          <IconGlobe />
        </button>
        <button type="button" className={iconButtonClass} aria-label="Уведомления">
          <span className="relative inline-flex">
            <IconBell />
            <span
              className="absolute -right-0.5 -top-0.5 flex h-3 min-w-[14px] 
                items-center justify-center rounded-full bg-violet-500 px-[2px] text-[7px] font-semibold leading-none text-white"
              aria-hidden
            >
              12
            </span>
          </span>
        </button>
        <button type="button" className={iconButtonClass} aria-label="Сообщения">
          <IconMail />
        </button>
        <button type="button" className={iconButtonClass} aria-label="Настройки">
          <IconSlidersVertical />
        </button>
        <LogoutButton />
      </div>
    </div>
  );
};

export default HeaderButtons;
