export async function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const fr = new FileReader()
    fr.onerror = () => reject(fr.error)
    fr.onload = () => resolve(String(fr.result))
    fr.readAsDataURL(file)
  })
}

export async function readFileAsText(file: File) {
  return new Promise<string>((resolve, reject) => {
    const fr = new FileReader()
    fr.onerror = () => reject(fr.error)
    fr.onload = () => resolve(String(fr.result))
    fr.readAsText(file)
  })
}
