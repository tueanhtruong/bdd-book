import { useEffect } from 'react';
import { InitContent } from '../BDDBook/content';
import { useConfig, useUpsertConfig } from './hook';

export const Config = () => {
  const { data } = useConfig();
  const { upsert } = useUpsertConfig();
  useEffect(() => {
    if (typeof data !== 'undefined' && data === null) {
      upsert({
        defaultTemplate: InitContent,
        path: 'config',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);
  return null;
};
