import type { Answer } from "@/types/guidance";

export const answers: Answer[] = [
  { id: "a1", sentence: "Yes, but not yet." },
  { id: "a2", sentence: "Wait for the second sign." },
  { id: "a3", sentence: "The answer lives in what you avoid." },
  { id: "a4", sentence: "Begin before you feel ready." },
  { id: "a5", sentence: "Let it rest for one more night." },
  { id: "a6", sentence: "You already decided. Admit it." },
  { id: "a7", sentence: "Choose the path with less noise." },
  { id: "a8", sentence: "Ask again after you have slept." },
  { id: "a9", sentence: "Say less, watch more." },
  { id: "a10", sentence: "The cost is higher than it looks." },
  { id: "a11", sentence: "Trust the person, not the promise." },
  { id: "a12", sentence: "Move slowly and it will hold." },
  { id: "a13", sentence: "This door closes soon." },
  { id: "a14", sentence: "Give it away and it returns." },
  { id: "a15", sentence: "Not this one. Not this time." },
  { id: "a16", sentence: "Your patience is the whole strategy." },
  { id: "a17", sentence: "Follow the version of you that is calm." },
  { id: "a18", sentence: "A small step today beats a plan tomorrow." },
  { id: "a19", sentence: "Someone is waiting for you to ask." },
  { id: "a20", sentence: "Stop rescuing what wants to fall." },
  { id: "a21", sentence: "The delay is protection." },
  { id: "a22", sentence: "Yes, and it will change everything." },
  { id: "a23", sentence: "Look again at what you dismissed first." },
  { id: "a24", sentence: "Rest is the productive choice." },
  { id: "a25", sentence: "Speak the honest sentence you keep swallowing." },
  { id: "a26", sentence: "Money is not the real question here." },
  { id: "a27", sentence: "Keep it private until it is rooted." },
  { id: "a28", sentence: "The old story ended. Stop rereading it." },
  { id: "a29", sentence: "Take the smaller room and the bigger risk." },
  { id: "a30", sentence: "It is simpler than you are making it." },
  { id: "a31", sentence: "Let them go without a speech." },
  { id: "a32", sentence: "Return to the thing you loved at seven." },
  { id: "a33", sentence: "No. And you will be relieved." },
  { id: "a34", sentence: "Build it twice, keep the second one." },
  { id: "a35", sentence: "The timing is right, the wording is not." },
  { id: "a36", sentence: "Feed the effort, not the doubt." },
  { id: "a37", sentence: "You are closer than the evidence shows." },
  { id: "a38", sentence: "Choose gratitude, then decide." },
  { id: "a39", sentence: "The quiet option is the strong one." },
  { id: "a40", sentence: "Walk. The answer arrives on the way back." },
];

export function pickRandomAnswer(): Answer {
  const index = Math.floor(Math.random() * answers.length);
  return answers[index];
}
