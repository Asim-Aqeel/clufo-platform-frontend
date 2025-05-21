import FallbackLoading from '@/components/FallbackLoading';
import ActivityStream from '@/components/wrappers/ActivityStream';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { useLayoutContext } from '@/context/useLayoutContext';
import React, { Suspense, useState } from 'react';
const ActivityStreamToggle = () => {
  const {
    activityStream: {
      open,
      toggle
    }
  } = useLayoutContext();
  const [hasOpenedOnce, setHasOpenedOnce] = useState(open);
  const toggleActivityStreamOffcanvas = () => {
    if (!hasOpenedOnce) setHasOpenedOnce(true);
    toggle();
  };
  return <>
      <div className="topbar-item d-none d-md-flex">
        <button onClick={toggleActivityStreamOffcanvas} type="button" className="topbar-button" id="theme-settings-btn" data-bs-toggle="offcanvas" data-bs-target="#theme-activity-offcanvas" aria-controls="theme-settings-offcanvas">
          <IconifyIcon icon='bx:time' className="fs-24 align-middle" />
        </button>
      </div>
      <Suspense fallback={<FallbackLoading />}>{hasOpenedOnce && <ActivityStream open={open} toggle={toggleActivityStreamOffcanvas} />}</Suspense>
    </>;
};
export default ActivityStreamToggle;