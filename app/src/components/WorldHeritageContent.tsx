import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LabsBrand } from './LabsBrand.tsx';

const CHIP =
  'focus-ring inline-flex min-h-11 items-center gap-1 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition hover:bg-canvas lg:min-h-8';

function ChipLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={CHIP}>
      {children}
      <ArrowUpRight className="h-3 w-3 text-muted" aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function IntroPane() {
  return (
    <div className="pb-4">
      <p className="text-[15px] leading-relaxed text-ink">
        In 1972, 130 member states attended the 17th annual session of the UNESCO General Conference. Among
        their priorities was the creation and adoption of measures to protect natural and cultural heritage.
        They argued that heritage, regardless of where it is located, belongs to all of us, and that it was
        our collective responsibility to protect and preserve it for future generations. The result of this
        meeting was the 1972 Convention Concerning the Protection of the World Cultural and Natural Heritage.
        The most recognizable part of the 1972 Convention was the World Heritage List.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
        <li>
          The World Heritage List records places that the World Heritage Committee has judged to have
          "outstanding universal value," significance so exceptional that it crosses national borders and
          matters to present and future generations. The list now includes more than 1,200 cultural, natural,
          and mixed sites in over 170 countries.
        </li>
        <li>
          A site can be listed only if the country where it lies nominates it and consents to its listing. It
          is then listed under one or more of ten criteria, six cultural and four natural. The criteria
          determine what makes each site outstanding, so two sites that look alike may be on the List for very
          different reasons.
        </li>
        <li>
          Listing recognizes a place as heritage that belongs to all the peoples of the world, and the
          international community shares a duty to help protect it. The site remains under the sovereignty of
          the country where it lies, and that country has the main responsibility for protecting and caring
          for it.
        </li>
        <li>
          The List is neither fixed nor complete. A site facing serious threats, such as armed conflict,
          natural disaster, or uncontrolled development, can be placed on the List of World Heritage in
          Danger. A site that loses the qualities it was listed for can be removed. A place that isn't on the
          List may still have outstanding universal value.
        </li>
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        <ChipLink href="https://whc.unesco.org/en/convention">The Convention</ChipLink>
        <ChipLink href="https://www.unesco.org/en/world-heritage">UNESCO World Heritage</ChipLink>
      </div>
      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <p className="text-xs text-muted">Built by</p>
        <LabsBrand className="h-[23px]" />
      </div>
    </div>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.1em] text-ink">{children}</h3>;
}

export function GuidePane({ onAbout }: { onAbout: () => void }) {
  return (
    <section className="pb-1 pr-1">
      <p className="text-[15px] leading-relaxed text-ink">
        The World Heritage List is the best-known result of the 1972 Convention Concerning the Protection of
        the World Cultural and Natural Heritage. The core idea of the 1972 Convention is that there are a
        small number of places that are not only valuable and important to the countries that hold them, but
        to all of humanity. These sites are so important that their protection and preservation should be
        everyone's concern.
      </p>

      <Heading>From Abu Simbel to a Treaty</Heading>
      <p className="mt-1.5">
        In the 1950s, Egypt began the construction of the Aswan High Dam. While providing massive amounts of
        hydroelectric power to the country, the reservoir that would be created would submerge thousands of
        historic and archaeological sites along the Nile valley in Egyptian and Sudanese Nubia. The most
        prominent of these sites was the mortuary temple of Ramses II at Abu Simbel, Egypt. In order to
        protect the site, Egypt and Sudan asked UNESCO for help to protect the temple against the rising
        waters created by the construction of the Aswan High Dam. In 1959 the international community launched
        an unprecedented campaign to not only save the temple at Abu Simbel, but to document, preserve, and
        protect all of the thousands of other archaeological and historic sites that would be forever lost
        under the waters of what became known as Lake Nasser. Engineers, architects, and stonemasons cut the
        Abu Simbel temples into blocks and reassembled them on higher ground. The temples of Philae were later
        moved to a nearby island. Thousands of archaeological and historic sites were excavated, documented,
        and preserved. The Nubian Campaign, as it came to be called, lasted 20 years and was paid for by more
        than 50 countries and cost more than US$80 million.
      </p>
      <p className="mt-2">
        The Nubian Campaign proved the idea of collective, world heritage. Nations were willing to invest
        money to save sites of cultural importance that were outside their own borders. People had been
        discussing international protection of heritage since the end of the First World War, and the Nubian
        Campaign turned the idea into practice. The success of the Nubian Campaign led UNESCO to mount similar
        campaigns to protect and preserve heritage in Venice, Moenjodaro in Pakistan, and Borobudur in
        Indonesia.
      </p>
      <p className="mt-2">
        At the same time, a second movement grew out of nature conservation. In 1965, a White House conference
        in Washington proposed a "World Heritage Trust" to protect outstanding natural and scenic areas
        alongside historic sites. In 1968, the International Union for Conservation of Nature put similar
        proposals to its members. The result was the UN Conference on the Human Environment in Stockholm in
        1972. These two threads, the protection of the natural world and the protection of the cultural world,
        would come together in one treaty.
      </p>

      <Heading>The 1972 Convention</Heading>
      <p className="mt-1.5">
        In 1972, UNESCO's General Conference adopted the Convention Concerning the Protection of the World
        Cultural and Natural Heritage in Paris on 16 November at the 17th annual session of the UNESCO General
        Conference. After all parties had ratified the treaty, it came into force on 17 December 1975. The
        treaty now has 196 state signatories. Liechtenstein is the only United Nations member state that is
        not a party to the treaty.
      </p>
      <p className="mt-2">
        Two critical ideas run through the Convention. The first is that cultural and natural heritage belong
        in the same framework. A temple and a coral reef can be held to the same standard and protected by the
        same system. The second idea is that of a division of responsibility for the preservation and
        protection of cultural and natural heritage. Each country maintains sovereignty over the sites of
        heritage in their own territory and carries the main responsibility of caring for that heritage. Other
        countries agree to help in the protection and preservation of that heritage, and to avoid anything
        that would deliberately damage heritage elsewhere. The Convention calls this dual responsibility
        "world heritage." The absolute critical distinction in the Convention's use of the term "world
        heritage" is that the world shares in the responsibility for these sites, not ownership over them.
      </p>

      <Heading>Who runs the system</Heading>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
        <dt className="font-medium text-ink">States Parties</dt>
        <dd>
          The countries that have joined the Convention. Each decides what to nominate from its own territory
          and cannot nominate places in another country. Once a site is listed, the country remains
          responsible for it and reports on its condition.
        </dd>
        <dt className="font-medium text-ink">General Assembly</dt>
        <dd>
          All the States Parties together. The Assembly meets every two years, elects the Committee, and
          decides how much each country pays into the World Heritage Fund.
        </dd>
        <dt className="font-medium text-ink">World Heritage Committee</dt>
        <dd>
          Twenty-one countries elected by the Assembly. They meet once a year and make the List's decisions:
          which sites go on, which go on the Danger List, and which come off. The Convention allows six-year
          terms, but most members step down after four so that other countries can serve.
        </dd>
        <dt className="font-medium text-ink">World Heritage Centre</dt>
        <dd>
          The office within UNESCO, in Paris, that runs the system day to day. It handles nominations,
          prepares the Committee's meetings and advises governments.
        </dd>
        <dt className="font-medium text-ink">Advisory Bodies</dt>
        <dd>
          Three independent expert organizations. ICOMOS reviews cultural sites and IUCN reviews natural ones,
          and both also monitor sites that are already listed. ICCROM advises on conserving cultural property
          and on training.
        </dd>
      </dl>

      <Heading>The standard: outstanding universal value</Heading>
      <p className="mt-1.5">
        Every listing rests on one judgment: whether a place has "outstanding universal value." The
        Operational Guidelines, the Committee's working rules, describe this as significance so exceptional
        that it transcends national boundaries and matters to all of humanity, now and in the future. The bar
        is set high on purpose. It is not enough for a place to be important to its country, beautiful, or
        deeply loved. A nomination has to clear three hurdles:
      </p>
      <ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-muted">
        <li>
          <span className="font-medium text-ink">Criteria.</span> The place must meet at least one of the ten
          criteria listed below.
        </li>
        <li>
          <span className="font-medium text-ink">Condition.</span> Enough of the place must survive, intact
          and over a large enough area, to carry its significance. Cultural sites must also be authentic:
          their materials, design, setting, uses and traditions must credibly express the values claimed for
          them.
        </li>
        <li>
          <span className="font-medium text-ink">Care.</span> The place must be protected by law and managed
          in a way that will sustain its value.
        </li>
      </ul>
      <p className="mt-2">
        When the Committee inscribes a site, it adopts a Statement of Outstanding Universal Value setting out
        exactly why the site was listed. Later decisions about the site are measured against that statement,
        whether the question is a proposed building or a place on the Danger List.
      </p>

      <Heading>The ten criteria</Heading>
      <p className="mt-1.5">
        Six criteria are cultural and four are natural. Most sites qualify under more than one, and you can
        filter the map by any of them.
      </p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
        <dt className="font-medium tabular-nums text-ink">(i)</dt>
        <dd>Represents a masterpiece of human creative genius.</dd>
        <dt className="font-medium tabular-nums text-ink">(ii)</dt>
        <dd>
          Shows an important exchange of human values over time or within a region, as seen in architecture,
          technology, monumental art, town planning or landscape design.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(iii)</dt>
        <dd>
          Bears unique or exceptional witness to a cultural tradition or civilization, whether still living or
          long gone.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(iv)</dt>
        <dd>
          Is an outstanding example of a type of building, ensemble or landscape that illustrates a
          significant stage in human history.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(v)</dt>
        <dd>
          Is an outstanding example of a traditional way of settling or using land or sea, one that represents
          a culture or a relationship between people and their environment, especially one now vulnerable to
          irreversible change.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(vi)</dt>
        <dd>
          Is directly associated with events, living traditions, ideas, beliefs, or artistic and literary
          works of outstanding universal significance. The Committee prefers to use this criterion together
          with others.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(vii)</dt>
        <dd>Contains superlative natural phenomena or areas of exceptional natural beauty.</dd>
        <dt className="font-medium tabular-nums text-ink">(viii)</dt>
        <dd>
          Is an outstanding record of a major stage in Earth's history, including the history of life,
          geological processes and significant landforms.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(ix)</dt>
        <dd>
          Is an outstanding example of the ecological and biological processes still shaping ecosystems and
          the plant and animal communities within them.
        </dd>
        <dt className="font-medium tabular-nums text-ink">(x)</dt>
        <dd>
          Contains the most important habitats for conserving biological diversity where it occurs, including
          habitats of threatened species.
        </dd>
      </dl>

      <Heading>Cultural, natural and mixed</Heading>
      <p className="mt-1.5">
        The Convention's definitions place every property in a category. Cultural heritage means monuments,
        groups of buildings and sites. Because those sites include works that combine nature and human effort,
        cultural landscapes such as rice terraces and vineyards are listed as cultural. Natural heritage means
        physical, biological and geological features, the habitats of threatened species, and natural areas. A
        property that satisfies both definitions is mixed. The map's three colors show these three categories.
      </p>
      <p className="mt-2">
        Two more terms appear in site records. A transboundary property crosses a national border and is
        nominated jointly by the countries involved. A serial property is a group of separate places listed
        together because, taken as a set, they have a significance that no single one of them has alone.
      </p>

      <Heading>From nomination to inscription</Heading>
      <ol className="mt-1.5 list-decimal space-y-1.5 pl-5">
        <li>
          <span className="font-medium text-ink">Tentative List.</span> Each country keeps a public list of
          the places it intends to nominate. A place has to appear there before it can be nominated.
        </li>
        <li>
          <span className="font-medium text-ink">Preliminary Assessment.</span> Before a country puts work
          into a full nomination, it must ask the Advisory Bodies for an early opinion, based on documents
          alone, on whether the place has a realistic case for outstanding universal value.
        </li>
        <li>
          <span className="font-medium text-ink">Nomination dossier.</span> The country prepares its formal
          case and files it with the World Heritage Centre. The case argues for outstanding universal value,
          states the criteria claimed, gives evidence of integrity and authenticity, and documents the laws
          and management plans that protect the place.
        </li>
        <li>
          <span className="font-medium text-ink">Expert evaluation.</span> ICOMOS examines cultural
          nominations, IUCN examines natural ones, and both examine mixed ones. The evaluators usually visit
          the site, then give the Committee a recommendation. The Committee can depart from that
          recommendation, and sometimes does.
        </li>
        <li>
          <span className="font-medium text-ink">Committee decision.</span> The Committee has four options. It
          can inscribe the site, refer the nomination back for more information, defer it for substantial
          rework, or decline to inscribe it. No place can be listed without its country's consent, and the
          Committee must consult the country before rejecting its nomination.
        </li>
      </ol>

      <Heading>Life on the List</Heading>
      <p className="mt-1.5">
        Inscription is the start of an ongoing relationship with the Committee. In six-year reporting cycles
        that move from region to region, countries report on how their sites are faring. Between those
        reports, a country is expected to warn the Committee in advance about any plan that could affect a
        site's value, such as a new highway, a high-rise or a major restoration. When concerns arise, the
        Committee examines a report on the site's state of conservation and can ask for specific corrective
        measures.
      </p>
      <p className="mt-2">
        For sites under serious and specific threat, the Committee keeps a second list, the List of World
        Heritage in Danger. The Convention names the kinds of threats it means, among them war, natural
        disasters, large-scale development, rapid urban or tourist growth, and abandonment. The list is for
        places that need major work and for which help has been requested. Placing a site on it is meant to
        bring in help, and the site comes off once the threats are dealt with. The Historic Centre of Vienna,
        for example, came off in 2026. The map's "danger" filter shows the sites on the list now.
      </p>
      <p className="mt-2">
        In the most serious cases, the Committee removes a site from the World Heritage List altogether. That
        has happened three times: to Oman's Arabian Oryx Sanctuary in 2007, Germany's Dresden Elbe Valley in
        2009 and Liverpool – Maritime Mercantile City in the United Kingdom in 2021.
      </p>

      <Heading>Common misconceptions</Heading>
      <ul className="mt-1.5 list-disc space-y-1.5 pl-5 marker:text-muted">
        <li>
          <span className="font-medium text-ink">"UNESCO owns or runs the sites."</span> It does neither.
          Listed places remain under the laws and management of the countries where they are.
        </li>
        <li>
          <span className="font-medium text-ink">"Listing comes with money."</span> Very little. The World
          Heritage Fund, paid for by the States Parties, has about US$4 million a year for the whole system.
          It goes mostly to technical help, training and emergencies, with priority for sites in danger.
        </li>
        <li>
          <span className="font-medium text-ink">"If it isn't listed, it isn't important."</span> Only a
          country can nominate places on its own territory, and many places that might qualify have never been
          nominated. The Convention itself says that a place left off the List may still have outstanding
          universal value.
        </li>
      </ul>

      <Heading>Beyond the World Heritage List</Heading>
      <p className="mt-1.5">
        The 1972 Convention is one of several UNESCO treaties on culture. The others cover different ground
        and work independently of this List.
      </p>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
        <dt className="font-medium tabular-nums text-ink">1954</dt>
        <dd>The Hague Convention, which protects cultural property during armed conflict.</dd>
        <dt className="font-medium tabular-nums text-ink">1970</dt>
        <dd>Measures against the illegal trade in cultural property.</dd>
        <dt className="font-medium tabular-nums text-ink">2001</dt>
        <dd>Protection of underwater heritage, from shipwrecks to submerged settlements.</dd>
        <dt className="font-medium tabular-nums text-ink">2003</dt>
        <dd>
          Safeguarding of intangible heritage, such as oral traditions, performing arts, rituals and
          craftsmanship.
        </dd>
        <dt className="font-medium tabular-nums text-ink">2005</dt>
        <dd>Protection and promotion of the diversity of cultural expressions.</dd>
      </dl>

      <div className="mt-6 flex flex-wrap gap-2">
        <ChipLink href="https://whc.unesco.org/en/convention">The Convention</ChipLink>
        <ChipLink href="https://whc.unesco.org/en/guidelines/">Operational Guidelines</ChipLink>
        <ChipLink href="https://whc.unesco.org/en/criteria/">Selection criteria</ChipLink>
        <ChipLink href="https://whc.unesco.org/en/nominations/">Nominations</ChipLink>
        <ChipLink href="https://whc.unesco.org/en/danger/">World Heritage in Danger</ChipLink>
        <ChipLink href="https://unesco.org/en/legal-affairs/standard-setting/conventions">
          All UNESCO conventions
        </ChipLink>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <button
          type="button"
          onClick={onAbout}
          className="focus-ring -mx-1 min-h-11 rounded px-1 text-left text-xs font-medium text-ink underline decoration-line underline-offset-2 hover:decoration-ink lg:min-h-0"
        >
          About this project: data sources, credits and shortcuts
        </button>
      </div>
    </section>
  );
}
