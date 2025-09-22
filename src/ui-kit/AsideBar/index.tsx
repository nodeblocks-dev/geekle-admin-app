import "./styles.css";

import { SideNavigation } from "@nodeblocks/frontend-side-navigation-block";

import { links } from "../../constants";
import { routes } from "../../routes";
import cx from "../../utils/cx";

export type AsideBarProps = {
  isMenuOpen: boolean;
  onMenuOpen: (isOpen: boolean) => void;
  currentPath: string;
};

export const AsideBar = ({ isMenuOpen, onMenuOpen, currentPath }: AsideBarProps) => {
  return (
    <SideNavigation
      isFloating={false}
      isMenuOpen={isMenuOpen}
      setIsMenuOpen={onMenuOpen}
      backgroundColor="tertiary"
    >
      <SideNavigation.Items>
        <a
          className={cx("side-navigation-item", currentPath === routes.applications && "active")}
          href={routes.applications}
        >
          <span className="material-symbols-outlined">approval</span>
          <span className="nbb-hidden-when-closed"> 利用申請</span>
        </a>
        <a
          className={cx("side-navigation-item", currentPath === routes.organizations && "active")}
          href={routes.organizations}
        >
          <span className="material-symbols-outlined">maps_home_work</span>
          <span className="nbb-hidden-when-closed"> 企業</span>
        </a>
        <a
          className={cx("side-navigation-item", currentPath === routes.users && "active")}
          href={routes.users}
        >
          <span className="material-symbols-outlined">computer</span>
          <span className="nbb-hidden-when-closed"> ユーザー</span>
        </a>
        <a target="_blank" className="side-navigation-item" href={links.stripe}>
          <span className="material-symbols-outlined">payments</span>
          <span className="nbb-hidden-when-closed"> 請求</span>
        </a>
        <a
          className={cx("side-navigation-item", currentPath === routes.members && "active")}
          href={routes.members}
        >
          <span className="material-symbols-outlined">person</span>
          <span className="nbb-hidden-when-closed"> メンバー</span>
        </a>
      </SideNavigation.Items>
    </SideNavigation>
  );
};
