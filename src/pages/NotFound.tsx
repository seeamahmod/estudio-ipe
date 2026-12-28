import { IpeFlower } from "../components/IpeFlower";
import { LeafShadow } from "../components/LeafShadow";
import { ButtonLink, Eyebrow } from "../components/ui";

export const NotFound = () => (
  <section className="page-top relative flex min-h-[min(820px,90svh)] items-center bg-paper pb-24">
    <LeafShadow />
    <div className="wrap relative flex flex-col items-start gap-6">
      <Eyebrow>Error 404</Eyebrow>
      <h1 className="t-h1 max-w-[760px]">This page stands in full sun. Nobody is here.</h1>
      <p className="t-lead max-w-[520px] text-stone">The address may be old or have a typing mistake. These two places have shade and somebody to talk to.</p>
      <div className="flex flex-wrap gap-3">
        <ButtonLink to="/">Back to the home page</ButtonLink>
        <ButtonLink to="/projects" tone="outline">
          See the projects
        </ButtonLink>
      </div>
    </div>
    <IpeFlower className="absolute right-[12%] bottom-10 size-16 rotate-12 max-md:right-6" />
  </section>
);
