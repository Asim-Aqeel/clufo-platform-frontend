import {
  Dispatch,
  MutableRefObject,
  SetStateAction,
  useRef,
  useState
} from 'react';
import usePhoenixForm, { UsePhoenixFormResult } from './usePhoenixForm';

export interface UseWizardFormResult<T> extends UsePhoenixFormResult<T> {
  selectedStep: number;
  setSelectedStep: Dispatch<SetStateAction<number>>;
  formRefs: MutableRefObject<(HTMLFormElement | null)[]>;
  goToStep: (targetStep: number) => void;
  validation?: boolean;
  totalStep: number;
  startOver: () => void;
  getCanNextPage: boolean;
  getCanPreviousPage: boolean;
  openDeniedModal: boolean;
  setOpenDeniedModal: Dispatch<SetStateAction<boolean>>;
  currentStepName: string;
  openOtpModal: boolean;
  setOpenOtpModal: Dispatch<SetStateAction<boolean>>
}

const submitEvent = new Event('submit', {
  bubbles: true,
  cancelable: true
});

const useWizardForm = <T,>(
  {
    validation,
    totalStep,
    stepNames
  }: {
    validation?: boolean;
    totalStep: number;
    stepNames: string[];
  },
  defaultValues?: Partial<T>
): UseWizardFormResult<T> => {
  const [selectedStep, setSelectedStep] = useState(1);
  const [openDeniedModal, setOpenDeniedModal] = useState(false);
  const [openOtpModal, setOpenOtpModal] = useState(false);
  const formRefs = useRef<HTMLFormElement[]>([]);
  const methods = usePhoenixForm<T>(defaultValues);

  const currentStepName = stepNames[selectedStep - 1] ?? 'UnknownStep';
  const goToStep = (targetStep: number) => {
    const form = formRefs.current[selectedStep - 1];
    if (currentStepName === "ClubDetailsForm" && !(methods.formData as any)?.otpVerified) {
      if (form) {
        form.dispatchEvent(submitEvent);
        if (form.checkValidity() || !validation) {
          setOpenOtpModal(true);
        } else {
          form.classList.add('was-validated');
        }
      }

    } else {
      if (targetStep <= totalStep && targetStep > 0) {
        if (selectedStep > targetStep) {
          setSelectedStep(Number(targetStep));
        } else {
          const form = formRefs.current[selectedStep - 1];

          if (form) {
            form.dispatchEvent(submitEvent);
            if (form.checkValidity() || !validation) {
              setSelectedStep(Number(targetStep));
            } else {
              form.classList.add('was-validated');
            }
          }
        }
      }
    }
  };

  const startOver = () => {
    setSelectedStep(1);
    methods.setFormData({} as T);
  };

  const getCanNextPage = selectedStep < totalStep;

  const getCanPreviousPage = selectedStep > 1;

  return {
    selectedStep,
    setSelectedStep,
    ...methods,
    formRefs,
    startOver,
    goToStep,
    validation: !!validation,
    totalStep,
    getCanNextPage,
    getCanPreviousPage,
    openDeniedModal,
    setOpenDeniedModal,
    currentStepName,
    openOtpModal,
    setOpenOtpModal
  };
};

export default useWizardForm;
