import { useEffect, useRef, useState } from "react";
import { Choices, FormResult, SelectField, TextArea, TextField } from "../components/Field";
import { CheckIcon } from "../components/icons";
import { PageHead } from "../components/PageHead";
import { Button, FactList } from "../components/ui";
import { budgets, emptyAnswers, firstThought, heat, kinds, labels, places, starts, states, steps, trees, type Answers } from "../data/start";
import { checkEmail, checkName, clean, focusFirstError, need, type Errors } from "../lib/validate";

const checks: { [K in keyof Answers]: (v: string) => string | undefined } = {
  place: (v) => need(v, "Choose the kind of plot."),
  state: (v) => need(v, "Choose a state."),
  town: (v) => need(v, "Add a town or neighbourhood."),
  size: (v) => need(v, "Add a rough size.") ?? (Number(v) >= 20 && Number(v) <= 100000 ? undefined : "Use a number between 20 and 100,000."),
  trees: (v) => need(v, "Choose one answer."),
  heat: (v) => need(v, "Choose one answer."),
  kind: (v) => need(v, "Choose a service. You can change it later."),
  wish: (v) => (v.trim().length >= 12 ? undefined : "One sentence is enough, but we need that one."),
  budget: (v) => need(v, "Choose a band."),
  start: (v) => need(v, "Choose one answer."),
  name: checkName,
  email: checkEmail,
};

const shown = (key: keyof Answers, value: string) => (key === "kind" ? (kinds.find((k) => k.value === value)?.label ?? "") : value);

export function StartPage() {
  const [answers, setAnswers] = useState<Answers>(emptyAnswers);
  const [errors, setErrors] = useState<Errors<Answers>>({});
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  // A service page passes its name along. The built page does not know the query, so it is read here.
  useEffect(() => {
    const kind = new URLSearchParams(location.search).get("kind");
    if (kinds.some((k) => k.value === kind)) setAnswers((a) => ({ ...a, kind: kind! }));
  }, []);

  const field = <K extends keyof Answers>(key: K) => ({
    label: labels[key],
    value: answers[key],
    error: errors[key],
    onChange: (value: string) => {
      setAnswers((a) => ({ ...a, [key]: value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    },
  });

  const show = (index: number) => {
    setStep(index);
    requestAnimationFrame(() => title.current?.focus());
  };
  const submit = () => {
    const found = clean<Answers>(Object.fromEntries(steps[step].fields.map((key) => [key, checks[key](answers[key])])));
    setErrors(found);
    if (Object.keys(found).length) return focusFirstError(form.current);
    if (step < steps.length - 1) show(step + 1);
    else setDone(true);
  };
  const reset = () => {
    setAnswers(emptyAnswers);
    setErrors({});
    setStep(0);
    setDone(false);
  };

  const given = (Object.keys(labels) as (keyof Answers)[]).filter((key) => key !== "wish" && answers[key]).map((key) => ({ label: labels[key], value: shown(key, answers[key]) }));

  return (
    <>
      <PageHead label="Start a project" title="Four short steps to a first idea" lead="It takes about three minutes. Photos and plans can wait until we talk." />
      <section aria-label="Project form" className="bg-white pb-20 lg:pb-30">
        <div className="wrap">
          {done ? (
            <div className="grid items-start gap-10 rounded-panel bg-paper p-6 md:p-10 lg:grid-cols-2 lg:gap-20 lg:p-14">
              <FormResult title={`Thank you, ${answers.name.trim().split(" ")[0]}. This is what we understood.`} onReset={reset} resetLabel="Start again">
                <p>{firstThought(answers)}</p>
                <p>In a real studio a partner would now look at the address and call you within three working days.</p>
              </FormResult>
              <div className="flex min-w-0 flex-col gap-5">
                <FactList facts={given} />
                <p className="text-stone [overflow-wrap:anywhere]">“{answers.wish.trim()}”</p>
              </div>
            </div>
          ) : (
            <div className="grid items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
              <ol aria-label="Steps" className="flex gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-ink/12">
                {steps.map((s, i) => (
                  <li key={s.title} aria-current={i === step ? "step" : undefined} className="flex items-center gap-4 max-lg:grow max-lg:justify-center lg:border-b lg:border-ink/12 lg:py-4">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-full font-display text-[18px] font-medium transition-colors duration-300 max-lg:h-2.5 max-lg:w-full max-lg:text-[0px] ${i === step ? "bg-jungle text-white" : i < step ? "bg-sun" : "bg-paper"}`}>
                      {i < step ? <CheckIcon size={16} className="max-lg:hidden" /> : i + 1}
                    </span>
                    <span className={`t-label font-medium max-lg:sr-only ${i === step ? "" : "text-stone"}`}>{s.title}</span>
                  </li>
                ))}
              </ol>
              <form
                ref={form}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
                className="flex flex-col gap-8 rounded-panel bg-paper p-5 md:p-10"
              >
                <div className="flex flex-col gap-2">
                  <p className="t-small text-stone">
                    Step {step + 1} of {steps.length}
                  </p>
                  <h2 ref={title} tabIndex={-1} className="t-h3 scroll-mt-32 outline-none">
                    {steps[step].title}
                  </h2>
                  <p className="text-stone">{steps[step].text}</p>
                </div>
                <div className="grid gap-6 md:grid-cols-2">
                  {step === 0 && (
                    <>
                      <Choices {...field("place")} name="place" options={places} className="md:col-span-2" />
                      <SelectField {...field("state")} options={states} placeholder="Choose a state" />
                      <TextField {...field("town")} placeholder="Vila Madalena" autoComplete="off" />
                      <TextField {...field("size")} placeholder="450" inputMode="numeric" autoComplete="off" />
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <Choices {...field("trees")} name="trees" options={trees} className="md:col-span-2" />
                      <Choices {...field("heat")} name="heat" options={heat} className="md:col-span-2" />
                    </>
                  )}
                  {step === 2 && (
                    <>
                      <SelectField {...field("kind")} options={kinds} placeholder="Choose a service" />
                      <TextArea {...field("wish")} label="What would you like, and what should we leave alone?" placeholder="A house for five, with a kitchen that looks at the mango tree." className="md:col-span-2" />
                    </>
                  )}
                  {step === 3 && (
                    <>
                      <Choices {...field("budget")} name="budget" options={budgets} className="md:col-span-2" />
                      <Choices {...field("start")} label="When would you like to start?" name="start" options={starts} className="md:col-span-2" />
                      <TextField {...field("name")} autoComplete="name" />
                      <TextField {...field("email")} type="email" autoComplete="email" />
                    </>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit">{step < steps.length - 1 ? "Next step" : "See the summary"}</Button>
                  {step > 0 && (
                    <Button tone="outline" arrow={false} onClick={() => show(step - 1)}>
                      Back
                    </Button>
                  )}
                </div>
                <p className="t-small text-stone">Demo form on a concept website: nothing is sent and nothing is stored.</p>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
