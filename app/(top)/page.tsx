import { FormLink } from "@/components/FormLink";
import { CARD_CLASS } from "@/components/styles";
import { FormDefinitions } from "@/lib/definitions";
import { ShadowCases } from "@/lib/shadow";

const FormLinks = FormDefinitions.map((form) => ({
  href: `/form?definition=${btoa(encodeURIComponent(JSON.stringify(form)))}`,
  title: form.name,
  description: form.description,
}));

const Groups = [
  { title: "Login", match: /login|otp/i },
  { title: "Register", match: /register/i },
  { title: "Password", match: /password/i },
  { title: "Identity & payment", match: /identity|payment|checkout/i },
  { title: "Other", match: /./ },
];

/* a form goes in the first group matching its name */
const groupOf = (name: string) =>
  Groups.find(({ match }) => match.test(name))?.title;

const Sections = [
  ...Groups.map(({ title }) => ({
    title,
    links: FormLinks.filter((link) => groupOf(link.title) === title),
  })),
  {
    title: "WebAuthn",
    links: [
      {
        href: "/webauthn",
        title: "🔐 WebAuthn Test",
        description: "Test WebAuthn registration and authentication",
      },
    ],
  },
  {
    title: "Shadow DOM",
    links: ShadowCases.map(({ name, ...link }) => ({
      ...link,
      href: `/shadow/${name}`,
    })),
  },
].filter(({ links }) => links.length > 0);

export default function Home() {
  return (
    <main className="flex flex-col items-center px-3 py-6 sm:px-8 sm:py-10">
      <span className="text-sm text-center max-w-sm mb-8 leading-6 text-white/70">
        {`Use these forms to test your password manager's Auto`}
        <strong>filth</strong>™︎
        <sup>(1)</sup> capabilities and check its Heu
        <strong>filth</strong>stics™︎<sup>(2)</sup>
      </span>
      <div className="flex w-full max-w-3xl flex-col gap-6">
        {Sections.map(({ title, links }) => (
          <section key={title}>
            <h2 className="mb-2 px-5 text-xs font-medium text-white/60">{title}</h2>
            <div className={`grid gap-1 p-2 sm:grid-cols-2 ${CARD_CLASS}`}>
              {links.map((link) => (
                <FormLink key={link.href} {...link} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="max-w-3xl flex flex-col text-xs mt-12 gap-6 px-5 leading-5 text-white/50">
        <blockquote>
          <strong className="text-white/80">
            <sup>(1) </sup>Autofilth™︎
          </strong>{" "}
          <em>(aw-toh-filth)</em>: The intricate art of algorithmic acrobatics
          wherein digital minions attempt to predict and populate form fields
          with perplexing precision, often resulting in a delightful dance of
          randomness and chaos reminiscent of a comedic ballet performed by
          cyborg clowns.
        </blockquote>
        <blockquote>
          <strong className="text-white/80">
            <sup>(2) </sup>Heufilthstics™︎
          </strong>{" "}
          <em>(hyoo-filth-stiks)</em>: The esoteric science of heuristic filth
          analysis, wherein the algorithmic equivalent of a detective with a
          magnifying glass attempts to decipher the murky depths of digital
          detritus, employing a blend of pseudo-logic, whimsical deduction, and
          a pinch of algorithmic absurdity to navigate the labyrinth of
          developer-generated entropy.
        </blockquote>

        <blockquote>
          <strong className="text-[#0b0d1a]">Help me</strong>
        </blockquote>
      </div>
    </main>
  );
}
