import CryptoJS from "crypto-js";
import { toast } from "react-toastify";
import type { IApplicationState } from "../store/state/app-state";

export const loadStorage = (): IApplicationState | undefined => {
  const decryptedStore = localStorage.getItem(`admin-state-${import.meta.env.VITE_APP_ENV_MODE}`);
  try {
    if (decryptedStore === null) {
      return undefined;
    } else {
      const bytesStore = CryptoJS.AES.decrypt(
        decryptedStore,
        import.meta.env.VITE_CIPHER
      );
      const serializedStore = bytesStore.toString(CryptoJS.enc.Utf8);
      return JSON.parse(serializedStore);
    }
  } catch (error) {
    toast.error('Error While Getting LocalStorage State!!!');
  }
};

export const saveStorage = (state: IApplicationState) => {
  try {
    const serializedState = JSON.stringify(state);
    return localStorage.setItem(
      `admin-state-${import.meta.env.VITE_APP_ENV_MODE}`,
      CryptoJS.AES.encrypt(
        CryptoJS.enc.Utf8.parse(serializedState),
        import.meta.env.VITE_CIPHER
      ).toString()
    );
  } catch (error) {
    toast.error('Error While Saving LocalStorage State!!!');
  }
};
