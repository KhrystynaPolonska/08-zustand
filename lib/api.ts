import { Note, NoteTag } from '@/types/note';
import axios, { type AxiosResponse } from 'axios';


interface NoteResponse {
  notes: Note[];
  totalPages: number;
}

export type Tag = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}
export interface FetchNotesParams {
  page?: number;
  perPage?: number;
  search?: string;
  tag?: NoteTag;
}
export interface PagedNotes {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  items: Note[];
};
type RawFetchNotesResponse = {
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  notes?: Note[];
  results?: Note[];
  items?: Note[];
  data?: Note[];
};

export type CreateNoteInput = Pick<Note, 'title' | 'content' | 'tag'>;


axios.defaults.baseURL = "https://notehub-public.goit.study/api";
const API_KEY = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

export const getNotes = async (
  page: number = 1,
  perPage: number = 12,
  search?: string,
  tag?: string
): Promise<NoteResponse> => {
  const response = await axios.get<NoteResponse>(`/notes`, {
    params: {
      page,
      perPage,
      ...(search ? { search } : {}),
      ...(tag && tag !== 'all' ? { tag } : {}),
    },
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  return response.data;
};


export const fetchNoteById = async (id: string): Promise<Note> => {
  const response = await axios.get<Note>(`/notes/${id}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  });
  return response.data;
};

export const createNote = async (note: {
  title: string;
  content: string;
  tag: NoteTag;
}): Promise<Note> => {
  const response = await axios.post<Note>(`/notes`, note, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  return response.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const response = await axios.delete<Note>(`/notes/${id}`, {
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  return response.data;
};

export async function fetchNotes(
  params: FetchNotesParams = {}
): Promise<PagedNotes> {
  const { page = 1, perPage = 12, search, tag } = params;

  const q = (search ?? '').trim();
  const queryParams: Record<string, unknown> = { page, perPage };

  if (q.length >= 2) queryParams.search = q;
  if (tag) queryParams.tag = tag;

  const res: AxiosResponse<RawFetchNotesResponse> = await axios.get('/notes', {
    params: queryParams,
  });

  const data = res.data;
  const items =
    data.notes ?? data.results ?? data.items ?? data.data ?? ([] as Note[]);

  return {
    page: data.page ?? page,
    perPage: data.perPage ?? perPage,
    totalItems: data.totalItems ?? items.length,
    totalPages:
      data.totalPages ??
      Math.max(
        1,
        Math.ceil((data.totalItems ?? items.length) / (data.perPage ?? perPage))
      ),
    items,
  };
}