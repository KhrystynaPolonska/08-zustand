'use client';

import Loading from '@/app/loading';
import NoteList from '@/components/NoteList/NoteList';
import Pagination from '@/components/Pagination/Pagination';
import SearchBox from '@/components/SearchBox/SearchBox';
import { getNotes } from '@/lib/api';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import css from './Notes.client.module.css';

type NotesProps = {
  tag?: string;
};

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

export default function NotesClient({ tag }: NotesProps) {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearch = useDebounce(search, 500);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', { page: currentPage, search: debouncedSearch, tag }],
    queryFn: () => getNotes(currentPage, 12, debouncedSearch, tag),
    placeholderData: keepPreviousData,
  });

  const notes = data?.notes || [];
  const totalPages = data?.totalPages || 1;

  if (isLoading) return <Loading />;
  if (isError) return <p>Error loading notes...</p>;

  return (
    <div className={css.toolb}>
      <Link href="/notes/action/create" className={css.butt}>
        Create note +
      </Link>

      <SearchBox
        value={search}
        onSearch={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
      />

      {notes.length > 0 && <NoteList notes={notes} />}

      {notes.length > 0 && (
        <Pagination
          pageCount={totalPages}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}
