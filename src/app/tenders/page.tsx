"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { tenders as allTenders } from '@/lib/data';
import { Icon } from '@/lib/icons.tsx';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function TendersPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTenders = allTenders.filter((tender) =>
    tender.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tender.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Active Tenders</h1>
          <p className="mt-2 text-lg text-muted-foreground">Find and participate in government procurement opportunities.</p>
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

        <div className="space-y-6">
          {filteredTenders.length > 0 ? (
            filteredTenders.map((tender) => (
              <Card key={tender.id} className="bg-card">
                <CardHeader>
                  <CardTitle>{tender.title}</CardTitle>
                  <div className="flex items-center gap-4 pt-2 text-sm text-muted-foreground">
                    <Badge variant="secondary">{tender.department}</Badge>
                    <span>Tender ID: {tender.id}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold">Value: <span className="font-normal">{tender.value}</span></p>
                      <p className="font-semibold">Closing Date: <span className="font-normal">{tender.closingDate}</span></p>
                    </div>
                    <Button asChild>
                      <Link href="#">View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <p className="text-center text-muted-foreground">No tenders found matching your search.</p>
          )}
        </div>
      </div>
    </div>
  );
}
