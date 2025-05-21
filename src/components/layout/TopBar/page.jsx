import IconifyIcon from '@/components/wrappers/IconifyIcon';
import ActivityStreamToggle from './components/ActivityStreamToggle';
import Notifications from './components/Notifications';
import ProfileDropdown from './components/ProfileDropdown';
import ThemeCustomizerToggle from './components/ThemeCustomizerToggle';
import LeftSideBarToggle from './components/LeftSideBarToggle';
import ThemeModeToggle from './components/ThemeModeToggle';
const TopBar = () => {
  return <>
      <header className="topbar">
        <div className="container-fluid">
          <div className="navbar-header">
            <div className="d-flex align-items-center">

              <LeftSideBarToggle />
              <form className="app-search d-none d-md-block ms-2">
                <div className="position-relative">
                  <input type="search" className="form-control" placeholder="Search..." autoComplete="off" />
                  <IconifyIcon icon="solar:magnifer-linear" className="search-widget-icon" />
                </div>
              </form>
            </div>
            <div className="d-flex align-items-center gap-1">
              {/* <div className="topbar-item">
                <button type="button" className="topbar-button" id="light-dark-mode">
                  <IconifyIcon icon='bx:moon' className=" fs-24 align-middle" />
                </button>
               </div> */}
              <ThemeModeToggle />
              
              <Notifications />

              <ThemeCustomizerToggle />

              <ActivityStreamToggle />

              <ProfileDropdown />
            </div>
          </div>
        </div>
      </header>
    </>;
};
export default TopBar;