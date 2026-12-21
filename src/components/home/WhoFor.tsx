import { SecHead } from "../shared/SecHead";
import type { PageSection } from "@/lib/sections";

/** Who AP is for: the five audiences in the positioning brief. */
const AUDIENCES = [
  {
    n: "01",
    h: "Aspiring entrepreneurs",
    p: "You have an idea and want to know whether it can become a business.",
  },
  {
    n: "02",
    h: "First-time founders",
    p: "You have started, and need clear guidance on the decisions in front of you.",
  },
  {
    n: "03",
    h: "Working professionals",
    p: "You are considering starting a business while you keep your job.",
  },
  {
    n: "04",
    h: "Career explorers",
    p: "Entrepreneurship is an alternative career you are weighing seriously.",
  },
  {
    n: "05",
    h: "Small business owners",
    p: "Your business works, and you want stronger fundamentals to grow it.",
  },
];

/** "Who this is for": the audiences AP helps, in plain terms. */
export function WhoFor({ sec }: { sec?: PageSection }) {
  if (sec?.hidden) return null;
  return (
    <section className="sec" id="who-for">
      <div className="wrap">
        <div className="sh">
          <div>
            <SecHead sec={sec} label="Who this is for" plain="Built for people " em="at the start." />
          </div>
        </div>
        <div className="c3 plain">
          {AUDIENCES.map((a) => (
            <div key={a.n}>
              <span className="lab">{a.n}</span>
              <h3>{a.h}</h3>
              <p>{a.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
