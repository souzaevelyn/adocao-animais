import { useEffect } from 'react';

const APP_NAME = 'Adote um Amigo';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${APP_NAME}` : APP_NAME;
  }, [title]);
}
