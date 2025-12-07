import { createContext, useState, useCallback } from "react";

export const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notice, setNotice] = useState(null); 

  const show = useCallback((text, type = "info", duration = 3500) => {
    setNotice({ text, type });
    if (duration > 0) setTimeout(() => setNotice(null), duration);
  }, []);

  const hide = useCallback(() => setNotice(null), []);

  return (
    <NotificationContext.Provider value={{ notice, show, hide }}>
      {children}
    </NotificationContext.Provider>
  );
}
