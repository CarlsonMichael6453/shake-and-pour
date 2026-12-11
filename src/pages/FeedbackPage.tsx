import { FeedbackForm } from "../components/FeedbackForm";

export function FeedbackPage() {
  return (
    <div className="page feedback-page">
      <header className="page-intro">
        <p className="eyebrow">The house hears you</p>
        <h1>Send feedback</h1>
        <p>A thumb, a note, and optionally an email. It opens in your mail app, addressed to the studio.</p>
      </header>
      <FeedbackForm />
    </div>
  );
}
