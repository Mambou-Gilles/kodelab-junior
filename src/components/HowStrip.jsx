// The gold "Look, Understand, Try, Practise" strip: how every lesson works.
export default function HowStrip() {
  return (
    <section className="how" aria-label="How the lessons work">
      <div className="wrap how-grid">
        {[
          ['Look', 'A picture card shows the big idea at a glance.'],
          ['Understand', 'Plain-English explanations go deeper than the card.'],
          ['Try', 'After each example, write your own version and check it.'],
          ['Practise', 'Exercises for every topic, checked instantly, unlocking one by one.'],
        ].map(([h, p], i) => (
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
