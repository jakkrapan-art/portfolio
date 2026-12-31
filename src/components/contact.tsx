import '../css/contact.css';

const Contact = () => (
  <section className="contact" id="contact">
    <div className="wrap">
      <h2>Contact me</h2>
      <dl className="contact-list">
        <div>
          <dt>Email</dt>
          <dd><a href="mailto:jakkrapan.art@gmail.com">jakkrapan.art@gmail.com</a></dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd><a href="tel:+66867501802">086-750-1802</a></dd>
        </div>
        <div>
          <dt>Code</dt>
          <dd><a href="https://github.com/jakkrapan-art" target="_blank" rel="noreferrer">GitHub</a></dd>
        </div>
        <div>
          <dt>Career</dt>
          <dd>
            <a href="https://www.linkedin.com/in/jakkrapan-thongphet-a81b30247/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default Contact;
