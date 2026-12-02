import Image from "next/image";

// Rendered from Slime Camp's sample session in PreviewTests.swift.
export const SlimeCampPreview = () => (
  <Image
    src="/slime-camp-overlay.webp"
    alt="Slime Camp’s Night Forest overlay showing a sample session with EXP, estimated net mesos, and level progress"
    width={808}
    height={704}
    className="mx-auto mt-auto h-auto w-full max-w-72"
  />
);
