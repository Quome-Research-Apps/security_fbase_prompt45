import Link from 'next/link';
import { mockJobs } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DollarSign, Clock, Search, MapPin } from 'lucide-react';

export default function JobsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <header className="mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">Find Your Next Opportunity</h1>
        <p className="text-muted-foreground mt-2">Browse thousands of jobs and find the perfect fit for your skills.</p>
      </header>
      
      <Card className="mb-8">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Job title, keywords, or company" className="pl-10" />
            </div>
             <div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="web-dev">Web Development</SelectItem>
                  <SelectItem value="design">Design & Creative</SelectItem>
                  <SelectItem value="writing">Writing & Translation</SelectItem>
                  <SelectItem value="marketing">Sales & Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">Fixed-Price</SelectItem>
                  <SelectItem value="hourly">Hourly</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full">Search</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {mockJobs.map((job) => (
          <Card key={job.id} className="transition-shadow duration-300 hover:shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl hover:text-primary transition-colors">
                        <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                    </CardTitle>
                    <CardDescription className="mt-1 flex items-center gap-4">
                        <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.client.country}</span>
                        <span>Posted {job.postedAt}</span>
                    </CardDescription>
                  </div>
                  <Button asChild variant="secondary">
                     <Link href={`/jobs/${job.id}`}>View Job</Link>
                  </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground line-clamp-2">{job.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {job.skills.slice(0, 5).map(skill => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                {job.budget.type === 'fixed' ? <DollarSign className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                <span>
                  {job.budget.type === 'fixed' 
                    ? `$${job.budget.amount} Fixed-Price` 
                    : `$${job.budget.hourlyRate?.min}-$${job.budget.hourlyRate?.max}/hr`}
                </span>
              </div>
               <div>
                <span>{job.proposals} proposals</span>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
