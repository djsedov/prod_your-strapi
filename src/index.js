'use strict';

module.exports = {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/*{ strapi }*/) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }) {
    const languages = [
      { name: 'Английский', slug: 'english' },
      { name: 'Французский', slug: 'french' },
      { name: 'Немецкий', slug: 'german' },
      { name: 'Испанский', slug: 'spanish' },
      { name: 'Итальянский', slug: 'italian' },
      { name: 'Польский', slug: 'polish' },
      { name: 'Грузинский', slug: 'georgian' },
      { name: 'Казахский', slug: 'kazakh' },
      { name: 'Киргизский', slug: 'kyrgyz' },
      { name: 'Узбекский', slug: 'uzbek' },
      { name: 'Таджикский', slug: 'tajik' },
      { name: 'Туркменский', slug: 'turkmen' },
      { name: 'Украинский', slug: 'ukrainian' },
      { name: 'Азербайджанский', slug: 'azerbaijani' },
      { name: 'Армянский', slug: 'armenian' },
      { name: 'Белорусский', slug: 'belarusian' },
      { name: 'Голландский', slug: 'dutch' },
      { name: 'Греческий', slug: 'greek' },
      { name: 'Латышский', slug: 'latvian' },
      { name: 'Литовский', slug: 'lithuanian' },
      { name: 'Румынский', slug: 'romanian' },
      { name: 'Сербский', slug: 'serbian' },
      { name: 'Словацкий', slug: 'slovak' },
      { name: 'Словенский', slug: 'slovenian' },
      { name: 'Чешский', slug: 'czech' },
      { name: 'Шведский', slug: 'swedish' },
      { name: 'Норвежский', slug: 'norwegian' },
      { name: 'Датский', slug: 'danish' },
      { name: 'Португальский', slug: 'portuguese' },
      { name: 'Финский', slug: 'finnish' },
      { name: 'Немецкий', slug: 'german' },
    ];

    const languageto = [
      { name: 'Русский', slug: 'russian' },
      { name: 'Английский', slug: 'english' },
      { name: 'Французский', slug: 'french' },
      { name: 'Немецкий', slug: 'german' },
      { name: 'Испанский', slug: 'spanish' },
      { name: 'Итальянский', slug: 'italian' },
    ];

    await Promise.all(
      languages.map(async (lang) => {
        const exists = await strapi.db.query('api::language.language').findOne({
          where: { slug: lang.slug },
        });
        if (!exists) {
          await strapi.documents('api::language.language').create({
            data: lang,
          });
        }
      })
    );

    await Promise.all(
      languageto.map(async (lang) => {
        const exists = await strapi.db.query('api::languageto.languageto').findOne({
          where: { slug: lang.slug },
        });
        if (!exists) {
          await strapi.documents('api::languageto.languageto').create({
            data: lang,
          });
        }
      })
    );
  },
};
