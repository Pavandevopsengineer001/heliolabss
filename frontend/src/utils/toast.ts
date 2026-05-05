import { ReactNode, createElement } from 'react';
import toast from 'react-hot-toast';

export const showSuccessToast = (message: string): void => {
  toast.success(message, {
    duration: 4000,
    position: 'top-right',
  });
};

export const showErrorToast = (message: string): void => {
  toast.error(message, {
    duration: 4000,
    position: 'top-right',
  });
};

export const showLoadingToast = (message: string): string => {
  return toast.loading(message, {
    position: 'top-right',
  });
};

export const updateToast = (toastId: string, message: string, type: 'success' | 'error'): void => {
  toast.dismiss(toastId);
  if (type === 'success') {
    showSuccessToast(message);
  } else {
    showErrorToast(message);
  }
};

export const showCustomToast = (
  message: ReactNode,
  duration: number = 4000
): void => {
  toast.custom((t) =>
    createElement(
      'div',
      {
        className: `${
        t.visible ? 'animate-fade-in' : 'animate-fade-out'
      } bg-white rounded-lg shadow-lg px-6 py-4 text-text-primary`,
      },
      message
    ), {
    duration,
  });
};
