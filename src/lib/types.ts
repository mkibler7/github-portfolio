export type Repo = {
    id: number;
    name: string;
    full_name: string;
    html_url: string;
    description: string | null;
    stargazers_count: number;
    updated_at: string; // ISO string
    fork: boolean;
    archived: boolean;
};