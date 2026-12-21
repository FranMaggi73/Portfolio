// El español vive en "/" y el inglés en "/en".
export const match = (param: string): param is 'en' => param === 'en';
