
import WizardForm from 'components/wizard/WizardForm';
import WizardNav from 'components/wizard/WizardNav';
import useWizardForm from 'hooks/useWizardForm';
import WizardFormProvider from 'providers/WizardFormProvider';
import { Card, Tab } from 'react-bootstrap';

import {
  fa1,
  fa2,
  fa3,
} from '@fortawesome/free-solid-svg-icons';
import ClubDetailsForm from './ClubDetailsForm';
import PlatformSettingsForm from './PlatformSettingsForm';
import PaymentInfoForm from './PaymentInfoForm';
import { WizardFormData } from 'pages/modules/forms/WizardExample';
import { useEffect, useState } from 'react';
import OtpModal from './OtpModal';
import { apiCall } from 'helpers/api';
import toast from 'react-hot-toast';

const stepNames = ["ClubDetailsForm", "PlatformSettingsForm", "PaymentForm"];

const ClubRegistrationForm = () => {
  const [showOtpModal, setShowOtpModal] = useState(false);

  const form = useWizardForm<WizardFormData>({
    totalStep: 3,
    validation: true,
    stepNames
  });

  const items = [
    {
      icon: fa1,
      step: 1,
      label: "Club Details"
    },
    {
      icon: fa2,
      step: 2,
      label: "Platform Settings"
    },
    {
      icon: fa3,
      step: 3,
      label: "Payment Info"
    }
  ]

  useEffect(() => {
    if (form.openOtpModal) {
      //call backend API
      const otpToken = localStorage.getItem('otpToken')
      if(!otpToken) generateOTP()
      setShowOtpModal(true)
    }
  }, [form.openOtpModal]);

  const generateOTP = async () => {
    const response = await apiCall(`/api/user/generate-otp`, { method: 'POST', body: { email: form.formData.email } });
    if(response.data.data){
      localStorage.setItem("otpToken", response.data.data)
    }
  }

  return (
    // <div className="d-flex vh-100 p-5">
    //   {/* 80% Width Section */}
    //   <div className='flex-grow-1'>
    //     <WizardFormProvider {...form}>
    //       <Card className="theme-wizard border-0 h-100">
    //         <Card.Header className=" pt-3 pb-2 border-bottom-0">
    //           <WizardNav items={items} />
    //         </Card.Header>
    //         <Card.Body>
    //           <Tab.Content className='d-flex flex-column h-100'>
    //             <Tab.Pane eventKey={1}>
    //               <WizardForm step={1}>
    //                 <ClubDetailsForm id='validation' form={form} />
    //               </WizardForm>
    //             </Tab.Pane>
    //             <Tab.Pane eventKey={2}>
    //               <WizardForm step={2}>
    //                 <WizardPersonalForm />
    //               </WizardForm>
    //             </Tab.Pane>
    //             <Tab.Pane eventKey={3}>
    //               <WizardForm step={3}>
    //                 <WizardBillingForm />
    //               </WizardForm>
    //             </Tab.Pane>
    //             <Tab.Pane eventKey={4}>
    //               <WizardSuccessStep />
    //             </Tab.Pane>
    //           </Tab.Content>
    //         </Card.Body>
    //         <Card.Footer className="border-top-0">
    //           <WizardFormFooter
    //             className={classNames({ 'd-none': !form.getCanNextPage })}
    //           />
    //         </Card.Footer>
    //       </Card>
    //     </WizardFormProvider>
    //   </div>

    //   {/* 20% Width Section */}
    //   {/* <div className="d-flex flex-column align-items-center justify-content-around flex-grow-1.3 h-100% bg-white rounded-top-lg">
    //     <div className='' style={{ width: '70%', fontFamily: 'Inter, sans-serif' }}>
    //       <h1 className='fs-3 fw-medium '>Club Informations</h1>
    //       <h3 className='fs-6 fw-medium mt-2 lh-base'>Update your basic club information here</h3>
    //     </div>
    //     <img src={png1} alt="img" style={{ maxHeight: '30%', maxWidth: '100%', objectFit: 'contain' }} />
    //   </div> */}
    // </div>
    <div className="p-5">
      <WizardFormProvider {...form}>
        <Card className="theme-wizard border-0">
          <Card.Header className="pt-3 pb-2 border-bottom-0 w-70">
            <WizardNav items={items}/>
          </Card.Header>
          <Card.Body>
            <Tab.Content>
              <Tab.Pane eventKey={1}>
                <WizardForm step={1}>
                  <ClubDetailsForm form={form} />
                </WizardForm>
              </Tab.Pane>
              <Tab.Pane eventKey={2}>
                <WizardForm step={2}>
                  <PlatformSettingsForm form={form} />
                </WizardForm>
              </Tab.Pane>
              <Tab.Pane eventKey={3}>
                <WizardForm step={3}>
                  <PaymentInfoForm form={form} />
                </WizardForm>
              </Tab.Pane>
              {/* <Tab.Pane eventKey={4}>
                <WizardSuccessStep />
              </Tab.Pane> */}
            </Tab.Content>
          </Card.Body>
          {/* <Card.Footer className="border-top-0">
            <WizardFormFooter
              className={classNames({ 'd-none': !form.getCanNextPage })}
            />
          </Card.Footer> */}
        </Card>
      </WizardFormProvider>

            {/* OTP Modal */}
      <OtpModal
        show={showOtpModal}
        onClose={() => {
          form.setOpenOtpModal(false)
          setShowOtpModal(false)
        }}
        onSuccess={() => {
          setShowOtpModal(false);
          form.setOpenOtpModal(false);
          form.formData.otpVerified = true
          form.goToStep(form.selectedStep + 1);  // move to next step on OTP success
        }}
      />
    </div>

  );
};
export default ClubRegistrationForm