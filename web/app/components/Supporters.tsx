import { useLocale, tr } from '~/lib/locale';
import { sized } from '~/lib/img';

// Pre-footer on every page: the festival's institutional supporters, as on the 2026 poster
// (armonia-prefooter.png). The Ministry of Culture comes first and largest, beside the heading;
// the other tiers follow in the poster's order, one ruled row each: label on the left from
// tablets up, logos with their names: a list on phones (logo beside the name), then 2, 3 and 4
// columns with the logo above the name.
// Logos sit in one fixed box so round, wide and tall marks look the same size.

type Text = { en: string; el: string; fr: string; it: string; de: string; es: string };

const copy = {
  title: {
    en: 'Institutional supporters',
    el: 'Θεσμικοί υποστηρικτές',
    fr: 'Partenaires institutionnels',
    it: 'Sostenitori istituzionali',
    de: 'Institutionelle Unterstützer',
    es: 'Apoyos institucionales',
  },
  intro: {
    en: 'The long-standing support of public institutions is key to the continuity and growth of the International Choral Festival of Preveza.',
    el: 'Η διαχρονική στήριξη των θεσμικών φορέων συμβάλλει καθοριστικά στη συνέχιση και ανάπτυξη του Διεθνούς Χορωδιακού Φεστιβάλ Πρέβεζας.',
    fr: 'Le soutien constant des institutions publiques est essentiel à la pérennité et au développement du Festival choral international de Preveza.',
    it: 'Il sostegno costante delle istituzioni è fondamentale per la continuità e la crescita del Festival corale internazionale di Preveza.',
    de: 'Die langjährige Unterstützung öffentlicher Institutionen trägt entscheidend zum Fortbestand und zur Entwicklung des Internationalen Chorfestivals Preveza bei.',
    es: 'El apoyo continuado de las instituciones públicas es clave para la continuidad y el desarrollo del Festival Coral Internacional de Preveza.',
  },
  auspices: {
    en: 'Under the auspices and with the financial support of',
    el: 'Υπό την αιγίδα και οικονομική υποστήριξη',
    fr: 'Sous l’égide et avec le soutien financier du',
    it: 'Con il patrocinio e il sostegno finanziario del',
    de: 'Unter der Schirmherrschaft und mit finanzieller Unterstützung des',
    es: 'Bajo los auspicios y con el apoyo económico del',
  },
  republic: {
    en: 'Hellenic Republic',
    el: 'Ελληνική Δημοκρατία',
    fr: 'République hellénique',
    it: 'Repubblica Ellenica',
    de: 'Hellenische Republik',
    es: 'República Helénica',
  },
  ministry: {
    en: 'Ministry of Culture',
    el: 'Υπουργείο Πολιτισμού',
    fr: 'Ministère de la Culture',
    it: 'Ministero della Cultura',
    de: 'Kulturministerium',
    es: 'Ministerio de Cultura',
  },
} satisfies Record<string, Text>;

const MINISTRY_LOGO = '/img/supporters/ypourgeio-politismou.svg';

type Supporter = { name: Text; logo: string };
type Tier = { id: string; label: Text; supporters: Supporter[] };

const tiers: Tier[] = [
  {
    id: 'organiser',
    label: { en: 'Organised by', el: 'Διοργάνωση', fr: 'Organisation', it: 'Organizzazione', de: 'Veranstalter', es: 'Organiza' },
    supporters: [
      {
        name: {
          en: 'Preveza Choir “Armonia”',
          el: 'Χορωδία Πρέβεζας «Αρμονία»',
          fr: 'Chœur « Armonia » de Preveza',
          it: 'Coro «Armonia» di Preveza',
          de: 'Chor „Armonia“ Preveza',
          es: 'Coro «Armonia» de Preveza',
        },
        logo: '/img/logo.webp',
      },
    ],
  },
  {
    id: 'co-organisers',
    label: { en: 'Co-organised by', el: 'Συνδιοργάνωση', fr: 'Coorganisation', it: 'Coorganizzazione', de: 'Mitveranstalter', es: 'Coorganizan' },
    supporters: [
      {
        name: {
          en: 'Municipality of Preveza',
          el: 'Δήμος Πρέβεζας',
          fr: 'Municipalité de Preveza',
          it: 'Comune di Preveza',
          de: 'Gemeinde Preveza',
          es: 'Municipio de Preveza',
        },
        logo: '/img/logo_dimosprevezas.webp',
      },
      {
        name: {
          en: 'Regional Unit of Preveza',
          el: 'Περιφερειακή Ενότητα Πρέβεζας',
          fr: 'Unité régionale de Preveza',
          it: 'Unità regionale di Preveza',
          de: 'Regionalbezirk Preveza',
          es: 'Unidad Regional de Preveza',
        },
        logo: '/img/perifereiaipeirou.webp',
      },
    ],
  },
  {
    id: 'assistance',
    label: { en: 'With the assistance of', el: 'Με τη συμπαράσταση', fr: 'Avec le concours de', it: 'Con la collaborazione di', de: 'In Zusammenarbeit mit', es: 'Con la colaboración de' },
    supporters: [
      {
        name: {
          en: 'Ephorate of Antiquities of Preveza',
          el: 'Εφορεία Αρχαιοτήτων Πρέβεζας',
          fr: 'Éphorie des antiquités de Preveza',
          it: 'Eforia delle antichità di Preveza',
          de: 'Ephorie für Altertümer Preveza',
          es: 'Eforía de Antigüedades de Preveza',
        },
        logo: MINISTRY_LOGO,
      },
      {
        name: {
          en: 'Holy Metropolis of Nikopolis and Preveza',
          el: 'Ιερά Μητρόπολη Νικοπόλεως & Πρεβέζης',
          fr: 'Sainte Métropole de Nicopolis et Preveza',
          it: 'Sacra Metropoli di Nicopoli e Preveza',
          de: 'Heilige Metropolie Nikopolis und Preveza',
          es: 'Santa Metrópolis de Nicópolis y Preveza',
        },
        logo: '/img/ieramitropoli.webp',
      },
    ],
  },
  {
    id: 'support',
    label: { en: 'Supported by', el: 'Με την υποστήριξη', fr: 'Avec le soutien de', it: 'Con il sostegno di', de: 'Mit Unterstützung von', es: 'Con el apoyo de' },
    supporters: [
      {
        name: {
          en: 'Historic Centre of Preveza',
          el: 'Ιστορικό Κέντρο Πρέβεζας',
          fr: 'Centre historique de Preveza',
          it: 'Centro storico di Preveza',
          de: 'Historisches Zentrum Preveza',
          es: 'Centro Histórico de Preveza',
        },
        logo: '/img/istoriko.webp',
      },
      {
        name: {
          en: 'Music School of Preveza',
          el: 'Μουσικό Σχολείο Πρέβεζας',
          fr: 'École de musique de Preveza',
          it: 'Scuola di musica di Preveza',
          de: 'Musikschule Preveza',
          es: 'Escuela de Música de Preveza',
        },
        logo: '/img/mousikosxoleio.webp',
      },
      {
        name: {
          en: 'Hellenic Rescue Team, Preveza branch',
          el: 'Ελληνική Ομάδα Διάσωσης, Παράρτημα Πρέβεζας',
          fr: 'Équipe hellénique de sauvetage, antenne de Preveza',
          it: 'Squadra ellenica di soccorso, sezione di Preveza',
          de: 'Hellenisches Rettungsteam, Zweigstelle Preveza',
          es: 'Equipo Helénico de Rescate, delegación de Preveza',
        },
        logo: '/img/commandos.webp',
      },
      {
        name: {
          en: 'Preveza Port Stevedores’ Association',
          el: 'Σύλλογος Φορτοεκφορτωτών Λιμένος Πρέβεζας',
          fr: 'Association des dockers du port de Preveza',
          it: 'Associazione dei portuali di Preveza',
          de: 'Verein der Hafenarbeiter Preveza',
          es: 'Asociación de Estibadores del Puerto de Preveza',
        },
        logo: '/img/supporters/fortoekfortotes.webp',
      },
    ],
  },
];

const label = 'type-label uppercase tracking-[0.14em] text-brand-maroon';

export function Supporters() {
  const locale = useLocale();
  const t = (text: Text) => tr(text, locale);

  return (
    <section
      aria-labelledby="supporters-title"
      className="border-t border-rule bg-surface text-body"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-20">
        {/* heading, and the Ministry of Culture first and largest */}
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,1.05fr)] lg:gap-14">
          <div>
            <h2 id="supporters-title" className="type-h2 text-brand-navy">
              {t(copy.title)}
            </h2>
            <span aria-hidden="true" className="mt-4 block h-0.5 w-12 bg-brand-maroon" />
            <p className="mt-5 max-w-xl text-muted">{t(copy.intro)}</p>
          </div>

          <figure className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-rule sm:p-7">
            <figcaption className={`${label} mb-5`}>{t(copy.auspices)}</figcaption>
            <div className="flex items-center gap-4 sm:gap-6">
              <img
                src={MINISTRY_LOGO}
                alt=""
                width={96}
                height={96}
                loading="lazy"
                className="size-16 shrink-0 rounded-md sm:size-24"
              />
              <p className="min-w-0">
                <span className="block text-[0.95rem] font-semibold uppercase tracking-wide text-brand-navy sm:type-h4">
                  {t(copy.republic)}
                </span>
                <span className="type-lead mt-0.5 block text-brand-navy">
                  {t(copy.ministry)}
                </span>
              </p>
            </div>
          </figure>
        </div>

        {/* the other tiers, one ruled row each */}
        <div className="mt-12 border-b border-rule lg:mt-16">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="grid gap-5 border-t border-rule py-7 md:grid-cols-[12rem_1fr] md:gap-8 lg:py-9"
            >
              <h3 className={`${label} md:pt-6`}>{t(tier.label)}</h3>
              <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 md:grid-cols-3 md:gap-y-8 lg:grid-cols-4">
                {tier.supporters.map((s) => (
                  <li key={s.logo + s.name.en} className="flex min-w-0 items-center gap-4 md:flex-col md:items-start md:gap-3">
                    <span className="grid h-16 w-20 shrink-0 place-items-center md:place-items-start">
                      <img
                        src={sized(s.logo, 400)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="max-h-16 max-w-20 object-contain mix-blend-multiply"
                      />
                    </span>
                    <span className="type-small min-w-0 [overflow-wrap:break-word] font-medium leading-snug text-brand-navy">
                      {t(s.name)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
