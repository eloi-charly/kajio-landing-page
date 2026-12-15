"use client";

const email = "nandry556@gmail.com";

export default function Contact() {
  return (
    <form
      action={`mailto:${email}`}
      method="post"
      encType="text/plain"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const subject = encodeURIComponent(`Kajio : ${data.get("objet")}`);
        const body = encodeURIComponent(String(data.get("message")));
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      }}
    >
      <label htmlFor="objet">Objet</label>
      <input id="objet" name="objet" required maxLength={90} pattern=".*\S.*" />
      <label htmlFor="message">Votre message</label>
      <textarea id="message" name="message" required maxLength={800} rows={4} />
      <button className="button">Préparer mon e-mail</button>
      <small>
        Votre messagerie s’ouvrira pour confirmer l’envoi. Si elle ne s’ouvre pas,
        écrivez à <a href={`mailto:${email}`}>{email}</a>.
      </small>
    </form>
  );
}
