import Link from "next/link";

export default function OneYearAtRampNote() {
  return (
    <div className="p-4">
      <Link
        href="/notes/scraps"
        className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
      >
        ← Back to Scraps
      </Link>
      <h1 className="section-title">One year at Ramp</h1>
      <h2 className="text-gray-500 text-lg mb-6">10/4/2026</h2>
      <div className="space-y-6 text-md">
        <p>
          Ive decided to beemind blogging in an effort to be more consistent
          about having thoughts and closing the loop on them.
        </p>

        <p>
          Since I hit my one year at Ramp recently, a friend suggested that I
          write about the things I've learned over the last year.
        </p>

        <p>
          I would say there are two defining themes of lessons ive learned in
          this time. The first theme is related to engineering and building in
          the age of AI. The second is more generic, related to being a part of a
          corporation, relationships, and working with others.
        </p>

        <h3 className="text-xl font-bold">Working with ai</h3>

        <p>
          When I was still an intern in summer of 2025, Claude Code had just
          become publicly available, powered by 3.7 Sonnet. Claude Code, along
          with Devin, Cursor, Windsurf, and open source tools like Cline were all
          starting to gain traction. While a lot of people were super bullish on
          ai coding, most were probably unprepared for just how much of software
          engineering ai was going to change.
        </p>

        <p>At that point in time, I was still writing most of my code by hand. To paint a picture:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>I was merging a few PRs a week.</li>
          <li>I found the size of my team's codebase so incredibly overwhelming.</li>
          <li>
            A lot of my time was dedicated towards getting CI to pass:
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>fixing <code>mypy</code> lint errors</li>
              <li>writing tests</li>
              <li>getting the tests to run</li>
            </ul>
          </li>
          <li>I worked on a single git worktree.</li>
          <li>Writing tests took up a lot of time. People would actually review the quality of the tests too.</li>
          <li>I often dreaded getting comments about refactoring code on my PRs, since they could take a really long time to do.</li>
          <li>I needed to have a fairly operationally granular understanding of the tools we use, like Temporal, SQLAlchemy, etc.</li>
        </ul>

        <p>
          Shortly after I started working full time in September of the same
          year, Claude Code continued to gain popularity. As the models got
          better and better, engineers at Ramp invested more and more into
          understanding what the capabilities of tools like Claude Code really
          were and building integrations for those tools to operate effectively
          within Ramp's stack.
        </p>

        <p>
          Up to that point, progress of ai tooling had felt fairly steady from
          my perspective - but a major inflection point came with the release of
          Opus 4.5. Then, it felt like the flood gates opened when labs and
          other companies realized just how much money there was to be made in
          ai coding tools, and the rest is quite literally history. Since Opus
          4.5, just 11 months ago, there have continued to be a series of step
          function improvements and inflections, like Fable, GPT 5.6, and most
          recently, Opus 5.5, not to mention, countless other models that have
          defined new points along the pareto, like open source Chinese models,
          etc.
        </p>

        <p>
          As the models and tooling kept getting better and better, we as
          engineers could continue to operate at a higher and more abstract
          level. Delegating entire feature implementations from speccing to QA
          and verification became the norm.
        </p>

        <p>The picture now versus to when I was an intern:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Writing any code by hand seems almost laughably far in the distant past.</li>
          <li>I merge an average of 30-40 PRs a week.</li>
          <li>No team's codebase is too overwhelming to put up a PR; getting onboarded onto a new codebase is 10x easier.</li>
          <li>I spend 0 time getting CI to pass.</li>
          <li>Refactoring = a prompt + waiting 5 minutes.</li>
          <li>No one even reads tests, at least not in my experience. Since there's so much slop, people don't even bother really.</li>
          <li>Coding agents can watch CI, auto-fix any issues, and iterate until the PR is ready to go.</li>
          <li>In my experience, not many people leave nits on PRs anymore - as long as high level approach is reasonable + there are no automated AI review comments, the PR is shippable.</li>
        </ul>

        <p>
          So is software engineering dead? Given the current progress of model
          improvement + swarm orchestration, I wouldn't be surprised if it
          continued along the trajectory of humans being further and further out
          of the loop. However, at the current point in time, I still feel like
          there are many cases where it is necessary for humans to steer or step
          in.
        </p>

        <p>
          Certain parts of software engineering have obviously become less
          important or obsolete, while other parts have relatively grown in
          importance. At the current point in time, it seems clear to me that
          there is still meaningful leverage that can be created in the following
          areas:
        </p>

        <h4 className="text-lg font-semibold">Architecture decisions</h4>
        <p>
          Since ai has sped up the software development cycle so much, the
          opportunity cost of making bad architecture decisions has become a lot
          higher. Architecture decisions can set up agents for success spirals,
          but also lead to death spirals and contribute to exponential mountains
          of slop debt.
        </p>

        <h4 className="text-lg font-semibold">Writing as a tool for thought</h4>
        <p>Writing is still important for 2 reasons:</p>
        <ol className="list-decimal pl-5 space-y-2">
          <li>
            <strong>Trust.</strong> It's still relatively pretty easy to tell
            when something is slop vs hand-written. In the age where an AI can
            feasibly complete any writing task (e.g. writing a product or
            technical spec) an engineer would be responsible for, the value of
            handwriting has become relatively more important because it conveys
            understanding which in turn conveys trust, that the writer has
            actually internalized the things they have put in front of the
            reader.
          </li>
          <li>
            <strong>Understanding.</strong> I think AI is great as a thought
            partner and teacher, but it can't replace someone's mental model and
            resulting decision making process. That still requires true
            understanding, and writing is one of the best ways to develop that
            mental model. Since AI impact on an engineer's work follows a
            K-shaped curve, having a sharper mental model can create relatively
            a lot more leverage than in pre-AI times.
          </li>
        </ol>

        <h4 className="text-lg font-semibold">Product intuition</h4>
        <p>
          There's been a massive investment into speeding up engineering with ai
          tooling. This has resulted in massive speedups for engineering work.
          However, the same is not true for product managers (or designers, to a
          lesser extent). The bottleneck has quickly shifted from eng to product
          - building product intuition is more important than ever for engineers.
        </p>

        <h4 className="text-lg font-semibold">Knowing what AI can and can't do</h4>
        <p>
          In a field where the frontier changes everyday, staying up to date is
          really important. Recently, ive been trying to do this by training
          myself to be more chronically online on Twitter. In any case, given
          the K-shaped curve of engineering, knowing the bounds of what AI can
          and can't do and thinking critically about how you can use AI to
          unlock more exponentials is increasingly important.
        </p>

        <h3 className="text-xl font-bold">Working in a corporation</h3>

        <p>
          Ramp was my very first corporate job/internship. I had never in the
          past reported to someone, worked in a team of more than 2-3 people,
          much less an org of 30 or a company of 1500.
        </p>

        <p>
          A lot of what ive learned boils down to trying to understand how the
          sausage is made. Obviously, the higher the level you are, the more
          you'll get of the birds eye - so I think especially when you start your
          career, it's important to try to understand how the company runs from a
          business perspective, who the important people are, how promo cycles
          work, etc.
        </p>

        <p>So how does one do this? Basically stay tapped tf in:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            Water cooler talk / gossip. If Ramp is at all representative of how
            much gossip happens at startups, then this is probably one of the
            best ways to stay in the know. Companies like Ramp are no longer
            small enough where everyone knows each other and knows what's going
            on, so it pays extra to know what's going on behind the scenes.
          </li>
          <li>
            Related to the previous point, certain people at the company will
            often know all the gossip first, so befriending someone who is in
            the know is often a good start. Others just won't care, so also be
            able to tell who's who.
          </li>
          <li>
            Be nosy. Monitor Slack channels that are important, dig around in
            other channels, read random PRs, read spicy threads. To me, it
            always felt like the opportunity cost of spending time nosing around
            vs making progress on your project work never felt worth it, but in
            hindsight, I think it's important because:
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>
                It will inform you about what the company / leadership's
                priorities are / what projects are happening. This should help
                inform your mental model of where your work fits in.
              </li>
              <li>
                Developing a birds eye view is difficult when your day to day is
                in the trenches (e.g. you're l3/l4), but it really helps puts
                things in perspective.
              </li>
              <li>
                Working on the right thing dominates other things, like working
                hard - snooping is a way to be more confident that you're
                working on the right thing.
              </li>
            </ul>
          </li>
        </ul>

        <p>
          To that end - staying tapped in will help you form a mental model of
          what to work on. In general:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Always try to work on things that are mission critical to the company or the org's success.</li>
          <li>
            Try to put yourself in places where you can absorb a lot of scope
            quickly.
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>
                For ex. this could happen because the area is a net new bet or
                that you think the area is ripe for more investment.
              </li>
            </ul>
          </li>
        </ul>

        <p>Another thing that I learned is that your reputation matters. A lot.</p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            This is one of the first things my manager told me when I started as
            an intern. Having a good reputation is really powerful in a small
            company - especially when the company grows past the phase where
            everyone still knows everyone, and can call bullshit. Having a
            generally good reputation opens a ton of doors / opportunities that
            you wouldn't have had otherwise:
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>faster promotions</li>
              <li>working on cool / high vis projects</li>
              <li>in general, earning more scope</li>
            </ul>
          </li>
          <li>
            So how exactly do you improve your reputation?
            <ul className="list-disc pl-5 mt-2 space-y-2">
              <li>
                In the long term, the right answer is really situational, but I
                think general advice I would give myself from the past year is
                just to play to your strengths and control what you can control.
                For example, things like being easy / pleasant to work with,
                being consistent about working hard, and expressing your opinions
                clearly and concisely when you feel strongly.
              </li>
              <li>
                In a more short term / operational sense:
                <ul className="list-disc pl-5 mt-2 space-y-2">
                  <li>be sure to make your work visible. aura farm. run victory laps. visibility and reputation are currency.</li>
                  <li>to be clear, the long term strategy will always work, but trying to aura farm without the substance to back it up doesn't. obviously doing both is best.</li>
                </ul>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}
