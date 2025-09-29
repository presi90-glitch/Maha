"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { departments as allDepartments } from '@/lib/data';
import { Icon } from '@/lib/icons.tsx';
import Link from 'next/link';

export default function DepartmentsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDepartments = allDepartments.filter((dept) =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-accent">Department Directory</h1>
          <p className="mt-2 text-lg text-muted-foreground">Find contact information and websites for all government departments.</p>
        </div>

        <div className="mx-auto mb-10 max-w-xl">
          <div className="relative">
            <Icon name="Search" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for a department..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredDepartments.map((dept) => (
            <Card key={dept.id} className="flex h-full flex-col bg-card">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon name={dept.iconName} className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle>{dept.name}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="mb-4 text-sm text-muted-foreground">{dept.description}</p>
                <div className="space-y-2 text-sm">
                  <p><strong>Contact:</strong> {dept.contact}</p>
                </div>
              </CardContent>
              <div className="p-6 pt-0">
                <Button asChild className="w-full" variant="outline">
                  <Link href={dept.website} target="_blank" rel="noopener noreferrer">
                    Visit Website <Icon name="ExternalLink" className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
