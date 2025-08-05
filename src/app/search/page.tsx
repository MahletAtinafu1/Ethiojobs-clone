"use client";

import { useSearchParams } from 'next/navigation';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('q');
}