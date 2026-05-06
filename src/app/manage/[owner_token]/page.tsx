import { getLetterByOwnerToken } from "@/lib/db";
import LetterPaper from "@/components/LetterPaper";
import PixelNatureBackground from "@/components/PixelNatureBackground";
import DeleteLetterButton from "@/components/DeleteLetterButton";
import Link from "next/link";

interface ManagePageProps {
  params: {
    owner_token: string;
  };
}

export default async function ManagePage({ params }: ManagePageProps) {
  const { owner_token } = await params;
  const letter = await getLetterByOwnerToken(owner_token);

  if (!letter) {
    return (
      <main className="min-h-screen relative flex items-center justify-center p-4 sm:p-8">
        <PixelNatureBackground />
        <LetterPaper className="text-center max-w-lg py-16">
          <h1 className="text-3xl font-playfair mb-6 text-[var(--color-wax)] italic">Letter Not Found</h1>
          <p className="font-playfair text-[var(--color-ink)] leading-relaxed">
            This letter has either been deleted or the owner link is invalid.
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

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 py-12">
      <PixelNatureBackground gender={letter.senderGender} />
      
      <div className="z-10 w-full max-w-xl sm:max-w-2xl md:max-w-xl lg:max-w-2xl mb-8">
        <div className="bg-red-50/90 backdrop-blur border border-red-200 rounded-md p-6 shadow-sm text-center">
          <h2 className="text-xl font-playfair font-bold text-red-900 mb-2">You are the Owner of this Letter</h2>
          <p className="text-sm text-red-800 mb-4">
            Only you can see this page. You can view your letter below or permanently delete it.
          </p>
          <div className="bg-white/50 inline-block px-4 py-2 rounded border border-red-100 text-xs font-mono text-red-700">
            View Link: {letter.view_token}
          </div>
        </div>
      </div>

      <div className="z-10 w-full max-w-xl sm:max-w-2xl md:max-w-xl lg:max-w-2xl opacity-80 pointer-events-none grayscale-[30%]">
        <LetterPaper>
          <div className="flex flex-col space-y-6">
            <div className="border-b border-[rgba(74,54,40,0.2)] pb-4">
              <span className="font-playfair text-xl text-[var(--color-ink-light)] mr-2">Dear,</span>
              <span className="font-dancing text-4xl text-[var(--color-ink)]">{letter.recipient}</span>
            </div>

            <div 
              className="w-full min-h-64 font-dancing text-2xl md:text-3xl leading-relaxed text-[var(--color-ink)] whitespace-pre-wrap py-4"
              style={{ lineHeight: "1.8" }}
            >
              {letter.body}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-t border-[rgba(74,54,40,0.2)] pt-6">
              <div className="flex items-end border-b border-[rgba(74,54,40,0.2)] pb-2">
                <span className="font-playfair text-lg text-[var(--color-ink-light)] mr-2">With love,</span>
                <span className="font-dancing text-3xl text-[var(--color-ink)]">{letter.sender}</span>
              </div>
              
              <span className="font-playfair italic text-sm text-[var(--color-ink-light)] border-b border-[rgba(74,54,40,0.2)] pb-2">
                {letter.date}
              </span>
            </div>
          </div>
        </LetterPaper>
      </div>

      <div className="z-10 mt-6">
        <DeleteLetterButton ownerToken={owner_token} />
      </div>
    </main>
  );
}
