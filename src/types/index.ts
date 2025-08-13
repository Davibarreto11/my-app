export type Feature = {
    id: string;
    title: string;
    description: string;
};

export type Testimonial = {
    id: string;
    quote: string;
    author: string;
};

export type NavigationLink = {
    id: string;
    label: string;
    href: string;
};

export type FormField = {
    id: string;
    label: string;
    type: string;
    required: boolean;
};