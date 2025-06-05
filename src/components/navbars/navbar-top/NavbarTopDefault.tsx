import { Button, Navbar } from 'react-bootstrap';
import { useAppContext } from 'providers/AppProvider';
import classNames from 'classnames';
import NavbarBrand from 'components/navbars/nav-items/NavbarBrand';
import NavItems from 'components/navbars/nav-items/NavItems';
import NavItemsSlim from 'components/navbars/nav-items/NavItemsSlim';
import DropdownSearchBox from 'components/common/DropdownSearchBox';
import SearchResult from 'components/common/SearchResult';
import { useBreakpoints } from 'providers/BreakpointsProvider';
import { UilArrowFromRight, UilLeftArrowToLeft } from '@iconscout/react-unicons';

const NavbarTopDefault = () => {
  const {
    config: { navbarTopShape, navbarTopAppearance,isNavbarVerticalCollapsed },
    setConfig
  } = useAppContext();

  const { breakpoints } = useBreakpoints();

  return (
    <Navbar
      className={classNames('navbar-top fixed-top', {
        'navbar-slim': navbarTopShape === 'slim'
        // 'navbar-darker': navbarTopAppearance === 'darker'
      })}
      expand
      variant=""
      data-navbar-appearance={navbarTopAppearance === 'darker' ? 'darker' : ''}
    >
      <div className="navbar-collapse ">
        <NavbarBrand />
       
            {isNavbarVerticalCollapsed ? (
              <UilArrowFromRight size={16} className="mb-1" style={{width: '7%'}}onClick={() => {
                setConfig({
                  isNavbarVerticalCollapsed: !isNavbarVerticalCollapsed
                });
              }}/>
            ) : (
              <>
                <UilLeftArrowToLeft size={16} className="mb-1"  style={{width: '7%'}} onClick={() => {
              setConfig({
                isNavbarVerticalCollapsed: !isNavbarVerticalCollapsed
              });
            }} />
              
              </>
            )}
        
        {navbarTopShape === 'default' ? (
          <>
         
            {breakpoints.up('lg') && (
              <DropdownSearchBox
                className="navbar-top-search-box"
                inputClassName="rounded-pill"
                size="sm"
                style={{ width: '25rem' }}
              >
                <SearchResult />
              </DropdownSearchBox>
            )}
            <NavItems />
          </>
        ) : (
          <NavItemsSlim />
        )}
      </div>
    </Navbar>
  );
};

export default NavbarTopDefault;
