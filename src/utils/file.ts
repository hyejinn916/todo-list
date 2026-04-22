export function isValidEnglishFileName(fileName: string): boolean {
  return /^[A-Za-z0-9._-]+$/.test(fileName);
}

export function isValidFileSize(file: File, maxSizeMB: number = 5): boolean {
  return file.size <= maxSizeMB * 1024 * 1024;
}