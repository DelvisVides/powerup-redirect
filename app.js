/* global TrelloPowerUp */
const ICON = './icon.svg'; // icono gris

function prettyDomain(href) {
  try { return new URL(href).hostname.replace(/^www\./,''); } catch { return 'Enlace'; }
}

TrelloPowerUp.initialize(
  {
    'card-buttons': async function (t) {
      const url = await t.get('card', 'shared', 'redirectUrl');
      if (url) {
        return [
          {
            icon: ICON,
            text: 'Abrir enlace',
            url,
            target: '_blank',
            condition: 'always'
          },
          {
            icon: ICON,
            text: 'Configurar enlace',
            callback: function (t) {
              return t.popup({
                title: 'Configurar redirección',
                url: t.signUrl('./views/configure.html'),
                height: 190
              });
            },
            condition: 'edit'
          }
        ];
      }
      return [
        {
          icon: ICON,
          text: 'Configurar enlace',
          callback: function (t) {
            return t.popup({
              title: 'Configurar redirección',
              url: t.signUrl('./views/configure.html'),
              height: 190
            });
          },
          condition: 'edit'
        }
      ];
    },

    'card-detail-badges': async function (t) {
      const url = await t.get('card', 'shared', 'redirectUrl');
      if (!url) return [];
      return [
        {
          title: 'Redirección',
          text: prettyDomain(url),
          url,
          target: '_blank'
        }
      ];
    },

    'card-back-section': function (t) {
      return {
        title: 'Redirección de tarjeta',
        icon: ICON,
        content: { type: 'iframe', url: t.signUrl('./views/section.html'), height: 220 },
        action: {
          text: 'Configurar',
          callback: (tt) =>
            tt.popup({
              title: 'Configurar redirección',
              url: tt.signUrl('./views/configure.html'),
              height: 190
            })
        }
      };
    }
  },
  { appName: 'Card Redirect (Privado)' }
);
