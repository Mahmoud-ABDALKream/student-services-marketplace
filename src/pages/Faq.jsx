import PageTitle from "../PageTitle.jsx";

const questions = [
  { q: "Who can use the marketplace?", a: "Any student of the university can offer or request services." },
  { q: "Is it free to join?", a: "Yes. Creating an account and posting a service is free." },
  { q: "How do I pay for a service?", a: "Payment is agreed directly between you and the provider. The website does not take any payment." },
  { q: "How long until the provider replies?", a: "Usually within one or two days. You can also call the provider using the phone number on the details page." },
  { q: "Can I offer more than one service?", a: "Yes, you can send the offer form as many times as you want." },
];

function Faq() {
  return (
    <>
      <PageTitle title="Frequently Asked Questions" />
      <section>
        <div className="container">
          {questions.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export default Faq;
