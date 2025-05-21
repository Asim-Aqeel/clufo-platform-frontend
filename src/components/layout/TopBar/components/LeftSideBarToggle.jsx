import IconifyIcon from '@/components/wrappers/IconifyIcon';
import React, { useCallback, useEffect } from 'react';
import { useLayoutContext } from '@/context/useLayoutContext';
import { debounce } from 'lodash';
import useViewPort from '@/hooks/useViewPort';
const LeftSideBarToggle = () => {
  const {
    menu: {
      size
    },
    changeMenu: {
      size: changeMenuSize
    },
    toggleBackdrop
  } = useLayoutContext();
  const handleMenuSize = () => {
    if (size === 'hidden') toggleBackdrop();
    if (size === 'condensed') changeMenuSize('default');else if (size === 'default') changeMenuSize('condensed');
  };
  const {
    width
  } = useViewPort();
  const resize = useCallback(debounce(() => {
    if (width <= 1140) {
      if (size !== 'hidden') changeMenuSize('hidden');
    } else {
      if (size !== 'default') changeMenuSize('default');
    }
  }, 500), [width]);
  useEffect(() => {
    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);
  return <div className="topbar-item">
      <button type="button" onClick={handleMenuSize} className="button-toggle-menu me-2">
        <IconifyIcon icon="solar:hamburger-menu-broken" className="fs-24 align-middle" />
      </button>
    </div>;
};
export default LeftSideBarToggle;