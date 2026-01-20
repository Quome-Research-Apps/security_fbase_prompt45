import { mockJobs, mockUsers } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { DollarSign, Clock, MapPin, Star, ShieldCheck, CheckCircle } from 'lucide-react';
import Link from 'next/link';

export default function JobDetailPage({ params }: { params: { id: string } }) {
  const job = mockJobs.find((j) => j.id === params.id);

  if (!job) {
    notFound();
  }

  const { client } = job;

  return (
    <div className="container mx-auto max-w-7xl py-8 px-4">
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{job.title}</CardTitle>
              <CardDescription className="flex items-center gap-4 pt-2">
                <span className="text-primary">{job.category}</span>
                <span>Posted {job.postedAt}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{job.description}</p>
              <Separator className="my-6" />
              <h3 className="font-semibold text-lg mb-4">Skills and Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map(skill => (
                  <Badge key={skill} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Submit Your Proposal</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cover-letter">Cover Letter</Label>
                <Textarea id="cover-letter" placeholder="Introduce yourself and explain why you're a great fit for this job." rows={8} />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bid">Your Bid</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="bid" type="number" placeholder="500" className="pl-10" />
                  </div>
                  <p className="text-xs text-muted-foreground">Client's budget: ${job.budget.amount}</p>
                </div>
                 <div className="space-y-2">
                    <Label>You will receive</Label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                      <Input disabled value="450.00" className="pl-10 font-semibold" />
                    </div>
                    <p className="text-xs text-muted-foreground">The 10% ConnectSphere fee is $50.00</p>
                </div>
              </div>
               <Button size="lg" className="w-full md:w-auto">Submit Proposal</Button>
            </CardContent>
          </Card>

        </div>

        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                         {job.budget.type === 'fixed' ? <DollarSign className="h-8 w-8 text-primary" /> : <Clock className="h-8 w-8 text-primary" />}
                        <div>
                             <CardTitle className="text-xl">
                                {job.budget.type === 'fixed' 
                                ? `$${job.budget.amount}` 
                                : `$${job.budget.hourlyRate?.min} - $${job.budget.hourlyRate?.max}`}
                            </CardTitle>
                            <CardDescription>
                                {job.budget.type === 'fixed' ? 'Fixed Price' : 'Hourly Rate'}
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
            </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">About the Client</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={client.avatarUrl} alt={client.name} data-ai-hint={client.imageHint} />
                  <AvatarFallback>{client.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-lg">{client.name}</h4>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {client.country}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < Math.floor(client.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                  ))}
                </div>
                <span className="font-semibold">{client.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">({client.reviews} reviews)</span>
              </div>
              
              <div className="flex items-center gap-2 text-sm font-medium">
                <ShieldCheck className="h-5 w-5 text-green-500" />
                <span>Payment method verified</span>
              </div>

               <Button className="w-full">View Client Profile</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
