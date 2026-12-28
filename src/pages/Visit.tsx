import { useEffect, useRef, useState } from "react";
import { Choices, FormResult, SelectField, TextField } from "../components/Field";
import { PageHead } from "../components/PageHead";
import { WholePhoto } from "../components/Photo";
import { Button, ConceptNote, FactList } from "../components/ui";
import { contact } from "../data/nav";
import { nextDays, times, type Day } from "../lib/slots";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const empty = { day: "", time: "", people: "1", name: "", email: "" };
type Visit = typeof empty;

const groups = ["1", "2", "3", "4", "5"].map((n) => ({ value: n, label: n === "1" ? "Just me" : `${n} people` }));

const see = [
  { title: "The long table", text: "Drawings in progress. Turn them round, that is what they are for." },
  { title: "The model shop", text: "Sônia shows how a roof is tested with a lamp." },
  { title: "The terrace", text: "Test walls, seedlings and the best coffee on the street." },
];

export function VisitPage() {
  const [visit, setVisit] = useState<Visit>(empty);
  const [errors, setErrors] = useState<Errors<Visit>>({});
  const [done, setDone] = useState(false);
  // The built page does not know today's date, so the days arrive in the browser.
  const [days, setDays] = useState<readonly Day[]>([]);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => setDays(nextDays()), []);

  const field = <K extends keyof Visit>(key: K) => ({
    value: visit[key],
    error: errors[key],
    onChange: (value: string) => {
      setVisit((v) => ({ ...v, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
  });

  const submit = () => {
    const found = clean<Visit>({ day: need(visit.day, "Choose a day."), time: need(visit.time, "Choose a time."), name: checkName(visit.name), email: checkEmail(visit.email) });
    setErrors(found);
    if (Object.keys(found).length) focusFirstError(form.current);
    else setDone(true);
  };

  return (
    <>
      <PageHead label="Visit the studio" title="Come in from the sun" lead={`We open the door on Tuesdays, Wednesdays and Thursdays. ${contact.address}.`} />
      <section className="bg-white pb-20 lg:pb-30">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,480px)] lg:gap-16">
          <div className="rounded-panel bg-paper p-5 md:p-10">
            {done ? (
              <FormResult
                title="Your visit, as chosen"
                resetLabel="Choose another time"
                onReset={() => {
                  setVisit(empty);
                  setDone(false);
                }}
              >
                <p className="font-semibold text-ink">
                  {visit.day}, {visit.time}
                </p>
                <p>
                  {visit.name.trim()}, {groups.find((g) => g.value === visit.people)!.label.toLowerCase()}. A real studio would now confirm by email.
                </p>
              </FormResult>
            ) : (
              <form
                ref={form}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="flex flex-col gap-8"
              >
                <h2 className="t-h3">Choose a day and a time</h2>
                {days.length ? (
                  <Choices {...field("day")} label="Day" name="day" options={days.map((d) => ({ value: d.value, label: `${d.weekday}, ${d.date}` }))} />
                ) : (
                  <p className="min-h-40 text-stone">Looking up the next open days.</p>
                )}
                <Choices {...field("time")} label="Time in São Paulo" name="time" options={times.map((t) => ({ value: t.value, label: t.value }))} />
                <p className="t-small -mt-5 min-h-5 text-stone">{times.find((t) => t.value === visit.time)?.note ?? "A visit takes about 45 minutes."}</p>
                <div className="grid gap-6 md:grid-cols-2">
                  <TextField {...field("name")} label="Name" autoComplete="name" />
                  <TextField {...field("email")} label="Email" type="email" autoComplete="email" />
                  <SelectField {...field("people")} label="How many of you?" options={groups} />
                </div>
                <Button type="submit" className="self-start">
                  Choose this visit
                </Button>
                <p className="t-small text-stone">Demo form on a concept website: nothing is sent and nothing is stored.</p>
              </form>
            )}
          </div>
          <div className="flex flex-col gap-8">
            <WholePhoto name="studio-table" alt="Large timber table with chairs beside a window full of plants" priority sizes="(width >= 1024px) 480px, 94vw" />
            <div>
              <h2 className="t-h4 mb-5">What you will see</h2>
              <FactListLong />
            </div>
          </div>
        </div>
      </section>
      <section className="section-y bg-paper">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[minmax(0,536px)_minmax(0,1fr)] lg:gap-20">
          <WholePhoto name="workshop" alt="Workshop with shelves and a person working at a long bench" sizes="(width >= 1024px) 536px, 94vw" />
          <div className="flex flex-col gap-7">
            <h2 className="t-h2">Before you come</h2>
            <FactList
              facts={[
                { label: "Language", value: "Portuguese, English or Spanish" },
                { label: "Children", value: "Welcome, there are blocks" },
                { label: "Steps", value: "One at the door, we have a ramp" },
                { label: "Closed", value: "20 December to 10 January" },
              ]}
            />
            <ConceptNote>Concept content: this studio does not exist, so please do not travel to the address.</ConceptNote>
          </div>
        </div>
      </section>
    </>
  );
}

const FactListLong = () => (
  <ul className="border-t border-ink/12">
    {see.map((s) => (
      <li key={s.title} className="border-b border-ink/12 py-4">
        <h3 className="font-semibold">{s.title}</h3>
        <p className="text-stone">{s.text}</p>
      </li>
    ))}
  </ul>
);
