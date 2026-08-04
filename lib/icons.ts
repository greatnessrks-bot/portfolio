export const commentIcons = [
  "Cpu",
  "Terminal",
  "CircuitBoard",
  "Binary",
  "Code2",
  "Bug",
  "Rocket",
  "Database",
  "Wifi",
  "Gamepad2",
  "Keyboard",
  "HardDrive",
] as const;

export function randomIcon() {
  return commentIcons[Math.floor(Math.random() * commentIcons.length)];
}