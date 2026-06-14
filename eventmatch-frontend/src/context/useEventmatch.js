import { useContext } from 'react';
import EventmatchContext from './eventmatchContextObject';

export function useEventmatch() {
  const context = useContext(EventmatchContext);
  if (!context) {
    throw new Error('useEventmatch must be used inside EventmatchProvider');
  }

  return context;
}
