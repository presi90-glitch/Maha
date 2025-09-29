"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { resolutions as allResolutions } from '@/lib/data';
import { Icon } from '@/lib/icons.tsx';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ResolutionsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResolutions = allResolutions.filter((res) =>
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    res.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-background">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Government Resolutions (GRs)</h1>
          <p className="mt-2 text-lg text-muted-foreground">Searchable archive of official government resolutions.</p>
        </div>

        <div className="mx-auto mb-10 max-w-xl">
          <div className="relative">
            <Icon name="Search" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by title or department..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          {filteredResolutions.length > 0 ? (
            filteredResolutions.map((res) => (
              <Card key={res.id} className="flex flex-col bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-grow">
                  <h3 className="font-semibold">{res.title}</h3>
                  <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-muted-foreground">
                    <Badge variant="outline">{res.department}</Badge>
                    <span>ID: {res.id}</span>
                    <span>Date: {res.date}</span>
                  </div>
                </div>
                <div className="mt-4 flex-shrink-0 sm:ml-4 sm:mt-0">
                  <Button asChild variant="outline">
                    <Link href={res.link} target="_blank" rel="noopener noreferrer">
                      Download PDF <Icon name="ExternalLink" className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <p className="text-center text-muted-foreground">No resolutions found matching your search.</p>
          )}
        </div>
      </div>
    </div>
  );
}
