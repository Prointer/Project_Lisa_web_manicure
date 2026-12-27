// Адрес файла из public/ с учётом base: сайт может жить не в корне домена (GitHub Pages)
export const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`
