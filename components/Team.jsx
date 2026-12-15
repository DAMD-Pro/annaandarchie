export default function Team() {
  return (
    <section id="team" className="section team">
      <div className="shell">
        <div className="section-intro">
          <div>
            <p className="eyebrow">06 / THE TEAM</p>
            <h2>Sport meets<br />storytelling.</h2>
          </div>
          <p>Bringing together physical education, creative direction and visual storytelling.</p>
        </div>
        <div className="team-grid">
          <article>
            <img src="/images/david.webp" alt="David Steadman — photograph from the original pitch bible" loading="lazy" />
            <span className="tag">Creator</span>
            <h3>David Steadman</h3>
            <p>A physical education teacher and the creator of Anna &amp; Archie, driven by the belief that there is a sport for everyone.</p>
          </article>
          <article>
            <img src="/images/bret-painter.webp" alt="Portrait of Bret Painter" loading="lazy" />
            <span className="tag">Art &amp; creative direction</span>
            <h3>Bret Painter</h3>
            <p>A senior art director and visual storyteller with over 20 years’ experience across editorial graphics, design, motion and interactive media, including The Independent, i and Metro. Bret brings a visual-first approach to shaping the world of Jump In.</p>
          </article>
        </div>
        <p className="fineprint">Wider production team and arrangements are to be confirmed.</p>
      </div>
    </section>
  );
}
