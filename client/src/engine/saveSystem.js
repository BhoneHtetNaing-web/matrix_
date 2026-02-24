export function saveProgress(scene) {
  localStorage.setItem("matrix_progress", scene);
}

export function loadProgress() {
  return localStorage.getItem("matrix_progress") || "boot";
}