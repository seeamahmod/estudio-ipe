import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { InstagramIcon, LinkedinIcon, PinterestIcon, WhatsappIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { Button, ButtonLink, ConceptNote } from "../components/ui";
import { contact } from "../data/nav";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const empty = { name: "", email: "", topic: "", message: "" };
type Message = typeof empty;

const topics = ["A house or a building", "A public project", "Press and talks", "Working with you", "Something else"].map((t) => ({ value: t, label: t }));

const channels = [
  { name: "Instagram", icon: InstagramIcon, text: "Site visits, seedlings and the ipê counter." },
  { name: "LinkedIn", icon: LinkedinIcon, text: "Open desks, talks and competition news." },
  { name: "Pinterest", icon: PinterestIcon, text: "Cobogó patterns, sorted by depth." },
  { name: "WhatsApp", icon: WhatsappIcon, text: "Short questions during studio hours." },
];

function MessageForm() {
  const [message, setMessage] = useState<Message>(empty);
  const [errors, setErrors] = useState<Errors<Message>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const field = <K extends keyof Message>(key: K) => ({
    value: message[key],
    error: errors[key],
    onChange: (value: string) => {
      setMessage((m) => ({ ...m, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
  });
  const submit = () => {
    const found = clean<Message>({
      name: checkName(message.name),
      email: checkEmail(message.email),
      topic: need(message.topic, "Choose a topic."),
      message: need(message.message, "Write a line or two."),
    });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setDone(true);
  };

  if (done)
    return (
      <FormResult
        title={`Thank you, ${message.name.trim().split(" ")[0]}`}
        resetLabel="Write another message"
        onReset={() => {
          setMessage(empty);
          setDone(false);
        }}
      >
        <p>Your message about “{message.topic.toLowerCase()}” is complete. In a real studio, Luísa would read it and answer within three working days.</p>
      </FormResult>
    );
  return (
    <form
      ref={form}
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      className="flex flex-col gap-6"
    >
      <h2 className="t-h3">Write to us</h2>
      <div className="grid gap-6 md:grid-cols-2">
        <TextField {...field("name")} label="Name" autoComplete="name" />
        <TextField {...field("email")} label="Email" type="email" autoComplete="email" />
        <SelectField {...field("topic")} label="Topic" options={topics} placeholder="Choose a topic" className="md:col-span-2" />
        <TextArea {...field("message")} label="Message" placeholder="Where is the plot, and what is too hot?" className="md:col-span-2" />
      </div>
      <Button type="submit" className="self-start">
        Check the message
      </Button>
      <p className="t-small text-stone">Demo form on a concept website: nothing is sent and nothing is stored.</p>
    </form>
  );
}

export const ContactPage = () => (
  <>
    <PageHead label="Contact" title="Say olá" lead="Tell us about a plot, a hot room or a square without trees. For a new project the four short steps are quicker.">
      <ButtonLink to="/start" tone="sun">
        Start a project
      </ButtonLink>
    </PageHead>
    <section className="bg-white pb-20 lg:pb-30">
      <div className="wrap grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,424px)] lg:gap-16">
        <div className="rounded-panel bg-paper p-5 md:p-10">
          <MessageForm />
        </div>
        <div id="reach" className="flex flex-col gap-8">
          <WholePhoto name="vila-madalena" alt="Pale building with a balcony, bougainvillea and the shadow of palm leaves" priority sizes="(width >= 1024px) 424px, 94vw" />
          <dl className="border-t border-ink/12">
            {[
              { label: "Email", value: contact.email },
              { label: "Phone", value: contact.phone },
              { label: "Address", value: contact.address },
              { label: "Hours", value: "Monday to Friday, 9:00 to 18:00" },
            ].map((r) => (
              <div key={r.label} className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-ink/12 py-4">
                <dt className="text-stone">{r.label}</dt>
                <dd className="font-semibold">{r.value}</dd>
              </div>
            ))}
          </dl>
          <ConceptNote>These details are invented and belong to the concept. Please use the form to try the page.</ConceptNote>
        </div>
      </div>
    </section>
    <section id="follow" className="section-y bg-paper">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,424px)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col gap-5">
          <h2 className="t-h2">Follow the shade</h2>
          <p className="t-lead text-stone">
            A concept studio has no real accounts, so there is nothing to tap here. This is what each channel would show. Until then, the{" "}
            <Link to="/journal" className="prose-link">
              journal
            </Link>{" "}
            is the best place to follow us.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ name, icon: Icon, text }) => (
            <li key={name} className="flex flex-col gap-4 rounded-card bg-white p-6">
              <span className="grid size-13 place-items-center rounded-full bg-paper">
                <Icon size={22} />
              </span>
              <div>
                <h3 className="t-h5">{name}</h3>
                <p className="text-stone">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  </>
);
