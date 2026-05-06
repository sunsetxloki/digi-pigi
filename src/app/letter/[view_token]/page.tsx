import { getLetterByViewToken } from "@/lib/db";
import LetterPaper from "@/components/LetterPaper";
import PixelNatureBackground from "@/components/PixelNatureBackground";
import LetterViewer from "@/components/LetterViewer";
import Link from "next/link";

interface ReadPageProps {
  params: {
    view_token: string;
  };
}

// Next.js 15 requires async params access if using dynamic segments
export default async function ReadPage({ params }: ReadPageProps) {
  // Await params in Next.js 15 app router
  const { view_token } = await params;
  const letter = await getLetterByViewToken(view_token);

  if (!letter) {
    return (
      <main className="min-h-screen relative flex items-center justify-center p-4 sm:p-8">
        <PixelNatureBackground />
        <LetterPaper className="text-center max-w-lg py-16">
          <h1 className="text-3xl font-playfair mb-6 text-[var(--color-wax)] italic">Lost to Time...</h1>
          <p className="font-playfair text-[var(--color-ink)] leading-relaxed">
            This letter does not exist or has been permanently removed by its sender.
          </p>
          <div className="mt-12">
            <Link href="/" className="font-playfair text-[var(--color-ink)] font-bold underline hover:text-[var(--color-ink-light)] transition-colors">
              Return Home
            </Link>
          </div>
        </LetterPaper>
      </main>
    );
  }

  // Recipient sees the opposite gender of the sender
  const bgGender = letter.senderGender === "boy" ? "girl" : "boy";

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 sm:p-8">
      <PixelNatureBackground gender={bgGender} />
      <div className="w-full max-w-xl sm:max-w-2xl md:max-w-xl lg:max-w-2xl">
        <LetterViewer letter={letter} />
      </div>
    </main>
  );
}
