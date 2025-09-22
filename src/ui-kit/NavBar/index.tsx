import "./styles.css";

import {
  Avatar,
  Menu,
  MenuContainer,
  MenuItem,
  MenuItemHeader,
  Typography,
} from "@basaldev/blocks-frontend-framework";
import { Navbar as NavbarBlock } from "@nodeblocks/frontend-navbar-block";
import { useEffect, useState } from "react";

import { routes } from "../../routes";

export type NavbarProps = {
  email?: string;
  name?: string;
  title?: string;
  onRedirect: (path: string) => void;
  onLogout: () => void;
  onSuccessLogout: (to: string) => void;
  onBack: () => void;
};

export const Navbar = ({
  email,
  name = "no name",
  title,
  onRedirect,
  onLogout,
  onSuccessLogout,
  onBack,
}: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleOpenMenu = () => {
    setIsMenuOpen(true);
  };

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    onLogout();
    onSuccessLogout(routes.login);
  };

  const handleMainPage = () => {
    onRedirect(routes.home);
  };

  useEffect(() => {
    //todo: we need to fix menu component to close when clicking outside of the avatar and menu
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        isMenuOpen &&
        !target.closest(".nav-user-avatar") &&
        !target.closest(".popover-nav-user-avatar")
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  return (
    <NavbarBlock backgroundColor={title ? "secondary" : "primary"}>
      <NavbarBlock.Left>
        {title ? (
          <div className="nav-back-button" onClick={onBack}>
            <span className="material-symbols-outlined">arrow_back</span>
          </div>
        ) : (
          <div className="nav-logo-container" onClick={handleMainPage}>
            <Typography className="text-bold-700" color="brand" type="heading" size="3XL">
              Geekle
            </Typography>
          </div>
        )}
      </NavbarBlock.Left>
      {title && (
        <NavbarBlock.Center>
          <Typography type="heading" size="L" weight="bold">
            {title}
          </Typography>
        </NavbarBlock.Center>
      )}
      {!title && email && (
        <NavbarBlock.Right>
          <div className="nav-user-avatar" onClick={handleOpenMenu}>
            <Avatar avatarSize="medium" />
          </div>
          <MenuContainer>
            <Menu
              isMenuOpen={isMenuOpen}
              items={[
                <MenuItemHeader key="header" email={email} name={name} />,
                <MenuItem
                  key="account-settings"
                  href={routes.settings}
                  onNavigate={(to: string) => {
                    onRedirect(to);
                    handleCloseMenu();
                  }}
                  text="アカウント設定"
                />,
                <MenuItem
                  key="logout"
                  onClick={() => {
                    handleLogout();
                    handleCloseMenu();
                  }}
                  onNavigate={() => {}}
                  text="ログアウト"
                />,
              ]}
              onMenuOpenUpdate={function Ua() {}}
              onNavigate={function Ua() {}}
              size="wide"
              anchorToClassName={"nav-user-avatar"}
            />
          </MenuContainer>
        </NavbarBlock.Right>
      )}
    </NavbarBlock>
  );
};
