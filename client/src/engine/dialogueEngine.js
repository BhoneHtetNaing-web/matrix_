const dialogues = {
  chapter1: [
    "You are beginning to see the code.",
    "The world is a construct.",
  ],
  chapter2: [
    "Agents are tracking you.",
    "Stay hidden.",
  ],
};

export function getDialogue(scene, index) {
  return dialogues[scene]?.[index] || "";
}