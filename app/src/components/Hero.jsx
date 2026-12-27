import profile from '../assets/profile.jpg'

export default function Hero() {
  return (
    <div className="hero">
      <div>
        <span className="status"><i></i>Seeking a research and development role in agriculture</span>
        <h1>I learn crops by <em>working them.</em></h1>
        <p className="lead">
          I'm a BSc (Hons) Agriculture graduate from Kalyan, Maharashtra. I spent 20 weeks living and
          working in rural Salgaon, led two teams of 12 on mushroom and nursery projects, and learned to
          keep careful records along the way.
        </p>
        <div className="cta">
          <a className="btn solid" href="#work">See my projects</a>
          <a className="btn line" href="#contact">Get in touch</a>
        </div>
      </div>
      <div className="arch"><img alt="Sakshi Rawat" src={profile} /></div>
    </div>
  )
}
