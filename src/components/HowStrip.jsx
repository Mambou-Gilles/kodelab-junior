// The gold "Look, Understand, Try, Practise" strip: how every lesson works.
// Projects get their own four steps.
const LESSON_STEPS = [
  ['Look', 'A picture card shows the big idea at a glance.'],
  ['Understand', 'Plain-English explanations go deeper than the card.'],
  ['Try', 'After each example, write your own version and check it.'],
  ['Practise', 'Exercises for every topic, checked instantly, unlocking one by one.'],
];
const PROJECT_STEPS = [
  ['Plan', 'The brief shows what you will build and which skills you need.'],
  ['Build', 'Write real HTML, CSS and JavaScript files, one milestone at a time.'],
  ['Check', 'Each milestone is checked instantly and unlocks the next one.'],
  ['Share', 'Download your project, make it your own, and publish it online.'],
];

export default function HowStrip({ projects = false }) {
  return (
    <section className="how" aria-label={projects ? 'How the projects work' : 'How the lessons work'}>
      <div className="wrap how-grid">
        {(projects ? PROJECT_STEPS : LESSON_STEPS).map(([h, p], i) => (
          <div key={h} className="how-item">
            <span className="how-step">{i + 1}</span>
            <h2>{h}</h2>
            <p>{p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
