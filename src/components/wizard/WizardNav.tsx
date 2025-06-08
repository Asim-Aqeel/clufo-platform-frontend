import {
  faCheck,
  faFileAlt,
  faLock,
  faUser
} from '@fortawesome/free-solid-svg-icons';
import { Nav } from 'react-bootstrap';
import WizardNavItem from './WizardNavItem';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';

type WizardNavItemType = {
  icon: IconDefinition;
  step: number;
  label: string;
};

interface WizardNavProps {
  items?: WizardNavItemType[];
}
const WizardNav = ({ items }: WizardNavProps) => {
  return (
    items?.length
      ?
      <Nav className="justify-content-between nav-wizard nav-wizard-success">
        {items.map((item,index) => <WizardNavItem key={index} icon={item?.icon} step={item?.step} label={item?.label} />)}
      </Nav >
      :
      <Nav className="justify-content-between nav-wizard nav-wizard-success">
        <WizardNavItem icon={faLock} step={1} label="Account" />
        <WizardNavItem icon={faUser} step={2} label="Personal" />
        <WizardNavItem icon={faFileAlt} step={3} label="Billing" />
        <WizardNavItem icon={faCheck} step={4} label="Done" />
      </Nav >

  );
};

export default WizardNav;
