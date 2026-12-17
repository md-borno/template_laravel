export function resolveImageUrl(image: string | null | undefined): string {
    if (!image) return '';

    const match =
        image.match(/drive\.google\.com\/file\/(?:u\/\d+\/)?d\/([\w-]+)/) ||
        image.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?(?:.*&)?id=([\w-]+)/);

    if (match) {
        return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1600`;
    }
    if (/^(https?:\/\/|blob:|data:)/.test(image)) {
        return image;
    }
    return image.startsWith('/') ? image : `/${image}`;
}
