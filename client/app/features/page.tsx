export default function FeaturesPage() {
  return (
    <main className="min-h-screen bg-background text-foreground px-6 py-20">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">About StudySync AI</h1>
          <p className="text-muted-foreground text-lg">
            Your complete AI-powered study companion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-2xl font-bold mb-3">Upload Notes</h2>
            <p className="text-muted-foreground">
              Upload PDFs, DOCX files, PPTs, and even handwritten notes.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-2xl font-bold mb-3">AI Summaries</h2>
            <p className="text-muted-foreground">
              Get short summaries, detailed summaries, and key points instantly.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-2xl font-bold mb-3">Smart Quizzes</h2>
            <p className="text-muted-foreground">
              Practice interactive quizzes generated from your own notes.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-2xl font-bold mb-3">Flashcards</h2>
            <p className="text-muted-foreground">
              Revise faster with automatically generated flashcards.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-3xl font-bold mb-4">AI Chat with Notes</h2>
          <p className="text-muted-foreground leading-8">
            Ask questions about your uploaded materials. If the concept is not
            present in the notes, StudySync AI will still explain the concept
            clearly while informing you that it was not found in your uploaded
            material.
          </p>
        </div>
      </div>
    </main>
  );
}