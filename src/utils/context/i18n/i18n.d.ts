type Locale = 'en' | 'ru';
type LocaleMessageId = keyof typeof import('../../../../public/static/locales/en.json');
type LocaleMessages = Record<LocaleMessageId, string>;

namespace FormatjsIntl {
  interface IntlConfig {
    locale: Locale;
  }
  interface Message {
    ids: LocaleMessageId;
  }
}
