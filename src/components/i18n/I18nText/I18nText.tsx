import type { ComponentProps } from 'react';

import { memo } from 'react';
import { FormattedMessage } from 'react-intl';

interface I18nTextProps {
  html?: boolean;
  id?: string;
  path: LocaleMessageId;
  values?: ComponentProps<typeof FormattedMessage>['values'];
}

export const I18nText = memo(({ path, id, values, html }: I18nTextProps) =>
  html ? (
    <FormattedMessage id={path} values={values}>
      {(txt) => <span dangerouslySetInnerHTML={{ __html: txt }} id={id} />}
    </FormattedMessage>
  ) : (
    <FormattedMessage id={path} values={values} />
  )
);

I18nText.displayName = 'I18nText';
